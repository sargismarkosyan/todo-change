# Spec 0023: What it serves, once

- **Status:** proposed
- **Issue:** none — direct request

## Who this is for

**Nobody in the product.** Nothing on screen changes. This serves whoever reads
`npm run trace` or a feature file's tag line and has to work out what the second
kind of tag was for.

## The job behind the request

Reading the trace summary and understanding it. *"4/5 guarantees asserted"* meant
nothing to the person it was printed for, and a number nobody can read is worse
than no number: it looks like coverage.

## Why now

0018 introduced two ways for a feature to say what it serves — a workflow, or a
guarantee — because two feature files genuinely served every attempt rather than
one. Five versions later the second mechanism has one reader, and that reader
says it does not help.

The idea underneath survives. **The five promises are still promises**; what goes
is the second tagging system, the gate around it, and the counter.

## The end value

One question, one answer: every feature names the workflow it serves, and there
is no second kind of tag to learn. The trace summary reads
`6 workflows · 2 live of 2 personas · 2 journey(s)` and every number in it is one
somebody asked for.

**How we would know it worked:** nobody has to ask what a line of the output
means, and a new feature file has exactly one decision to make about its tags.

## What changes

- **`specs/spec.md`** — *What it must always be* keeps all five promises, as
  prose. The `@guarantee:` ids, the `@planned` marker and the gate paragraph are
  gone. Nothing about what the product must be has changed.
- **Seven feature files retagged** from `@guarantee:` to the workflow they sit
  in. Storage names `name-a-recipe` and `find-a-recipe` — what you wrote is
  there, and it is there when you come back. Reading and the paper name
  `find-a-recipe`; reach names `find-a-recipe` and `correct-a-line`; the books
  migration names `organise-the-books`.
- **`specs/features/guarantees/` → `specs/features/always/`.** The folder was
  named after a concept that no longer exists; it holds the two files whose
  subject is the whole page rather than one thing on it.
- **`tools/trace.mjs`, `tools/gherkin.mjs`, `tools/report.mjs`** — `loadGuarantees`
  deleted, both guarantee gates removed, and two counters dropped from the
  summary: guarantees, and **walkthroughs**. The walkthrough count was the same
  six workflows counted a second time; the gate already errors when they do not
  match, so the number added nothing but a second word for one thing.
- **`tests/unit/layers.test.mjs`** — the `loadGuarantees` block deleted.
- Docs and both map skills follow.

**Rules added or changed:** none. No `@rule:` id moves, no `Example:` changes.
403 tests pass, unchanged.

## What we are not doing

- **Dropping the promises.** Instant, trustworthy, legible, kept-not-cleared,
  within reach are all still in `spec.md`, still asserted by the same feature
  files, and still asserted at the end of all six walkthroughs. Only the id
  system around them is gone.
- **Removing the walkthrough tests or their gate.** Six end-to-end tests stay,
  and every workflow must still be walked by one — that check is what stops a
  workflow being a costume. Only the redundant count in the output went.
- **Re-cutting the workflows.** Still next, and still carrying Nell's removal.

## Data

None. No `localStorage`, no `src/`.

## Risks

- **Two features now name a workflow they only partly serve.** `storage/` holds
  true for all six attempts and now names two of them. That is less precise than
  a guarantee id was, and it is the real cost of this change. The mitigation is
  that the promise itself is still written down in `spec.md`, where it was
  always the authority — the tag was never what made it true.
- **`@planned` on a promise is gone**, and it was doing honest work: *Instant*
  was marked as claimed-but-unchecked. That admission now lives only in prose,
  where nothing enforces it. If a promise needs enforcing again, it needs a
  feature file that checks it, not a tag that says nobody has.

## Acceptance checks

1. `npm run verify` → green; 403 tests, no errors.
2. `npm run trace` summary reads `6 workflows · 2 live of 2 personas · 2 journey(s)`.
3. `grep -rn "@guarantee:" specs/ tools/ tests/ | grep -v specs/changes/` → nothing.
4. `specs/spec.md` still lists five promises under *What it must always be*.
5. `ls specs/features/always/` → the two page-wide feature files and a spec.
