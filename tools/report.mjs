#!/usr/bin/env node
// Builds the markdown report CI posts on a pull request.
//
// This is a reporting tool, not a gate. It runs after `npm run trace` and
// `npm test` have already passed, and it deliberately recomputes neither:
// traceability is proven by the gate having passed, so this only counts and
// compares. Nothing here can fail a build.
//
// The comparison column is the same numbers computed against the base branch,
// read from a throwaway worktree. gherkin.mjs has no dependencies, so that
// costs a shallow fetch and no install.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadFeatures, loadTagged, loadWorkflows } from './gherkin.mjs';

const BASE_REF = process.env.BASE_REF || 'main';
const LCOV_FILE = 'coverage/lcov.info';
const SPEC_LCOV_FILE = 'coverage/spec-bound.info';
const THRESHOLD = 95;
// The behaviour tests are held lower on purpose. They reach every line and
// nearly every function, but the last few branches are defensive guards no Rule
// describes — and writing tests for those is the coverage filler the pipeline
// exists to reject.
const SPEC_THRESHOLD = 90;

const git = (args, cwd = '.') =>
  execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });

/** Rule ids claimed by the behaviour tests, via `rule('some-id', ...)`. */
function rulesUnderTest(root) {
  const ids = new Set();
  const walk = (current) => {
    for (const entry of readdirSync(current).sort()) {
      const full = join(current, entry);
      if (statSync(full).isDirectory()) {
        if (entry !== 'unit' && entry !== 'support') walk(full);
      } else if (entry.endsWith('.test.mjs')) {
        const source = readFileSync(full, 'utf8');
        for (const m of source.matchAll(/\brule\(\s*['"]([^'"]+)['"]/g)) ids.add(m[1]);
      }
    }
  };
  try {
    walk(root);
  } catch {
    /* no tests folder is a reportable state, not a crash */
  }
  return ids;
}

/** The numbers this report is about, for one checkout. */
function measure(root) {
  const { features, rulesById } = loadFeatures(join(root, 'specs', 'features'));
  const rules = [...rulesById.values()];
  const { workflows } = loadWorkflows(join(root, 'specs', 'workflows'));
  const { docs: personas } = loadTagged(join(root, 'specs', 'personas'), 'persona');
  const { docs: journeys } = loadTagged(join(root, 'specs', 'journeys'), 'journey');
  const live = rules.filter((r) => !r.planned);
  const tested = rulesUnderTest(join(root, 'tests'));
  return {
    features: features.length,
    live: live.length,
    liveTested: live.filter((r) => tested.has(r.id)).length,
    planned: rules.filter((r) => r.planned),
    workflows: workflows.length,
    personas: personas.filter((p) => !p.retired).length,
    journeys: journeys.length,
  };
}

/** LF/LH, BRF/BRH, FNF/FNH summed across every file in the lcov record. */
function coverage(file) {
  if (!existsSync(file)) return null;
  const totals = { LF: 0, LH: 0, BRF: 0, BRH: 0, FNF: 0, FNH: 0 };
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const [key, value] = line.split(':');
    if (key in totals) totals[key] += Number(value) || 0;
  }
  const row = (hit, found) => ({ hit, found, pct: found === 0 ? 100 : (hit / found) * 100 });
  return {
    Lines: row(totals.LH, totals.LF),
    Branches: row(totals.BRH, totals.BRF),
    Functions: row(totals.FNH, totals.FNF),
  };
}

/** The base branch in a throwaway worktree, or null when it cannot be reached. */
function withBaseline(fn) {
  let dir = null;
  try {
    dir = mkdtempSync(join(tmpdir(), 'todo-change-base-'));
    git(['fetch', '--depth=1', 'origin', BASE_REF]);
    git(['worktree', 'add', '--detach', dir, 'FETCH_HEAD']);
    return fn(measure(dir));
  } catch {
    return fn(null);
  } finally {
    if (dir) {
      try {
        git(['worktree', 'remove', '--force', dir]);
      } catch {
        /* a leftover temp dir is not worth failing a report over */
      }
    }
  }
}

const delta = (before, after) => {
  if (before === null || before === undefined) return '';
  const d = after - before;
  return d === 0 ? '–' : d > 0 ? `+${d}` : `${d}`;
};

const out = [];
const now = measure('.');

withBaseline((base) => {
  out.push('## Spec health', '');
  out.push(`| | \`${BASE_REF}\` | this branch | |`);
  out.push('| --- | ---: | ---: | :--- |');
  const rows = [
    ['Personas', base?.personas, now.personas],
    ['Journeys', base?.journeys, now.journeys],
    ['Workflows', base?.workflows, now.workflows],
    ['Feature files', base?.features, now.features],
    ['Live rules', base?.live, now.live],
    ['Planned rules', base?.planned.length, now.planned.length],
  ];
  for (const [label, before, after] of rows) {
    out.push(`| ${label} | ${before ?? '–'} | ${after} | ${delta(before, after)} |`);
  }
  out.push('');
  if (!base) {
    out.push(`> Could not read \`${BASE_REF}\` to compare against; showing this branch only.`, '');
  }
});

if (now.planned.length > 0) {
  out.push('### Specced but not built', '');
  out.push('Tagged `@planned`. These are exempt from needing a test until the tag comes off:', '');
  for (const rule of now.planned.sort((a, b) => a.id.localeCompare(b.id))) {
    out.push(`- \`${rule.id}\` — ${rule.name}  <br>\`${rule.path}\``);
  }
  out.push('');
} else {
  out.push('Nothing is left tagged `@planned` — every written rule is built and tested.', '');
}

const cov = coverage(LCOV_FILE);
const specPct = now.live === 0 ? 100 : (now.liveTested / now.live) * 100;
out.push('## Coverage', '');
out.push('| | % | hit / total |', '| --- | ---: | ---: |');
out.push(
  `| Live rules reached by a behaviour test | ${specPct.toFixed(2)}${specPct >= 100 ? '' : ' ⚠️'} ` +
    `| ${now.liveTested} / ${now.live} |`,
);
const specCov = coverage(SPEC_LCOV_FILE);
if (specCov) {
  for (const [label, { hit, found, pct }] of Object.entries(specCov)) {
    const mark = pct + 1e-9 >= SPEC_THRESHOLD ? '' : ' ⚠️';
    out.push(`| ${label}, behaviour tests only | ${pct.toFixed(2)}${mark} | ${hit} / ${found} |`);
  }
}
if (cov) {
  for (const [label, { hit, found, pct }] of Object.entries(cov)) {
    const mark = pct + 1e-9 >= THRESHOLD ? '' : ' ⚠️';
    out.push(`| ${label}, every test | ${pct.toFixed(2)}${mark} | ${hit} / ${found} |`);
  }
}
out.push('');
if (specCov && cov) {
  out.push(
    `**${SPEC_THRESHOLD}% is the bar for the behaviour-tests-only rows, ${THRESHOLD}% for the rest.** ` +
      'Those tests reach every line of the app; what they do not reach is a tail of defensive ' +
      'branches no Rule describes, which is why they are held lower rather than padded to meet ' +
      'the same number.',
    '',
  );
} else if (cov) {
  out.push(`Gate is ${THRESHOLD}%.`, '');
} else {
  out.push(`No coverage data at \`${LCOV_FILE}\`.`, '');
}

out.push('<sub>Posted by `tools/report.mjs`. Reporting only — it cannot fail a build.</sub>');
console.log(out.join('\n'));
