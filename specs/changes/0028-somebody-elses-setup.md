# Spec 0028: Somebody else's setup

- **Status:** approved
- **Issue:** none — direct request

## Who this is for

**Not Theo, and not Nell.** Nothing a person using the app can see moves. This
is the second change of the shape
[process.md](https://github.com/sargismarkosyan/livespec/blob/main/method/process.md#a-technical-change-that-serves-no-workflow-is-correct-not-a-gap)
describes and [change 0016](0016-somebody-elses-frame.md) is the worked example
of: taken for whoever owns the process rather than for whoever uses the product,
argued in the open, with every workflow coming out the far side exactly the shape
it went in.

It is for **the next repository**. This one has spent twenty-seven versions
working out how spec-driven development runs when the code stays the source of
truth and the spec carries the context around it. That method is now the most
valuable thing here, and it is welded to a recipe book.

No workflow file, no persona file, and no feature file changes. There is nothing
to tag, and tagging this under `find-a-recipe` to fill in the template would be
the bad tag that paragraph exists to prevent.

## The job behind the request

The literal ask was *move the setup skills into a standalone repo published as a
Claude marketplace, so this repo enables a plugin instead of maintaining the
setup.*

The job is **stop paying for the process twice.** Every fix to how the loop runs
currently lands as a commit in the app's own history, and every new repo that
wants the loop starts by copying markdown out of this one and editing the nouns.
The process wants its own history and its own distribution; this repo wants to go
back to being one app, its specs, and a series of screenshots.

And the constraint that arrived with the ask, which is the whole design of this
change: **capture the soul, not the implementation.** `npm run verify` is not the
rule. It is one infrastructure's answer to a rule. The next repo may answer with
`pytest`, a Makefile, or a CI job nobody runs locally, and it will still be
running this process correctly.

## Why now

- **2,479 lines** of process live here: 1,295 across the six `specs/setup/`
  documents and 1,084 across the six `.claude/skills/*/SKILL.md`. Roughly 1,150
  of those lines describe the loop, the git conventions, the gate semantics and
  how a test earns its keep — none of which is about recipes.
- **The skills are welded to this repo.** `refine-spec` alone names
  `specs/personas/nell.md`, `keeping-what-you-cook.md`, "the six workflows" and
  "recipe" across twenty references. Reusing it anywhere means a find-and-replace,
  which is the failure mode where two copies drift and neither is the source.
- **The screenshot series is getting diluted.** The deliverable is one picture per
  version of the app. Versions spent entirely on process — and there have been
  several — produce a version number with nothing to look at, because the change
  was to the repo's method rather than to the book.

## The end value

The process is installable. A second repository gets the loop by enabling a
plugin and writing its own personas, workflows and journeys — no copied setup
documents, no renamed nouns. This repository's history goes back to being the
app's history.

**How we would know it worked:** a fresh repository with nothing under
`specs/setup/` but its own bindings can run the loop end to end; and a fix to how
`feedback` files an issue no longer produces a commit in the recipe book.

## The principle: the plugin states the invariant, the repo states the binding

This is the line every file gets sorted by, and it is not "setup goes to the
plugin."

| The plugin says | This repo says |
|---|---|
| every rule carries a permanent id, and something verifies each one | `@rule:` tags, `tools/trace.mjs`, the matrix output |
| the gate runs both directions — no unverified rule, no untraced test | `tools/gherkin.mjs` and the `rule()` / `workflow()` helpers |
| coverage is measured honestly, and lines alone are the weakest signal | 95% of lines, branches and functions; Node's built-in runner |
| a gate that has never failed is not known to be a gate | the fault-injection table, which is evidence about *these* gates |
| every commit is a screenshot candidate, so every commit is green | `npm run verify` |
| the pull request carries a moving picture, not a frozen frame | `tools/clip.py`, `docs/screenshots/`, a raw URL pinned to the commit |
| a warning surviving two versions becomes an error or gets deleted | which warnings currently exist, and since when |

**The test for any sentence: could it survive a repo with pytest and a
Makefile?** If yes it is soul and goes to the plugin. If it names a command, a
filename, a threshold or a language, it is a binding and stays here.

**One thing the plugin does assume, deliberately:** Gherkin with stable rule ids,
`@planned` for specced-but-unbuilt, and a prose layer above it for personas,
workflows and journeys. That is not infrastructure leaking in — that *is* the
method. Said out loud here so it reads as a decision rather than an oversight.

## What changes

**A new repository, [`sargismarkosyan/livespec`](https://github.com/sargismarkosyan/livespec)**,
holding a marketplace manifest and one plugin. One repo, one plugin, no split —
the six skills are one method and there is no second consumer to justify
separating them. The name says the promise: the spec stays alive because the
gates keep it honest, as against a spec-first toolchain that generates the code
and leaves the document to rot.

**Moves to the plugin:**

- All six skills, de-hardcoded. They stop naming `nell.md` and
  `keeping-what-you-cook.md` and instead read whatever lives under
  `specs/personas/`, `specs/workflows/`, `specs/journeys/`. Convention, not
  configuration.
- `process.md` — the loop, the eight steps, the rules, and when the process gets
  in the way. Minus the app's name.
- `repository.md` — branches, pull requests, commit and issue conventions, closing
  an issue by the job rather than the request, and the moving-picture rule.
- The soul half of `pipeline.md` — why there are two gates and not one, what each
  failure *means*, the id system, permanence, `@planned`, and the fault-injection
  discipline.
- The soul half of `testing.md` — behaviour versus unit, writing against the rule
  rather than the implementation, and why a flaky test is worse than none.
- `skills.md` becomes the plugin's own README.
- **All four templates** — `specs/changes/TEMPLATE.md`,
  `specs/personas/TEMPLATE.md`, `specs/journeys/TEMPLATE.md`,
  `specs/workflows/TEMPLATE.feature`, 274 lines. Three of the four already name
  nothing about recipes and move as they stand. The change-spec template is the
  exception: it prompts for Nell by name, for *workflow 5 (Return)*, and for the
  `localStorage` shape. Those become placeholders — the persona, the promise most
  at risk, the storage contract — and the skill fills them from the repo it is
  standing in. **No templating engine.** The skill already reads
  `specs/personas/` and `specs/spec.md`; writing the right nouns into a document
  is the job it exists to do.
- `tools/clip.py`, because only a skill ever runs it. Nothing in CI touches it.

**Stays here:**

- `tools/trace.mjs`, `gherkin.mjs`, `test.mjs`, `report.mjs`, the `package.json`
  scripts and `.github/workflows/`. CI has no plugins installed.
- `constraints.md` — no backend, `localStorage`, no build step, the vendored
  libraries, the browser model, the vocabulary. These are this app's decisions,
  not the method's.
- A much shorter `specs/setup/` holding **the bindings**: the commands, the
  thresholds, the paths, the fault-injection evidence, the two-Nodes lore, the
  report, and the Pages deploy. It has to stay reviewable in a diff.
- `CLAUDE.md`, trimmed to what the app is, where the bindings are, and that the
  process comes from the plugin.

**`tools/gherkin.mjs` loses two conditions.** It skips `TEMPLATE.feature` and
`TEMPLATE.md` by name in two places (`gherkin.mjs:28` and `gherkin.mjs:229`).
With no template under `specs/`, both are dead and get deleted — the only line
of implementation this change makes to a gate, and it removes rather than adds.

**`.claude/skills/` is deleted here.** The repo's `.claude/settings.json` names
the marketplace and enables the plugin, so a clone gets the process without a
manual install step.

**No `@rule:` ids added or changed.** No feature file, no workflow file, no
persona file.

## What we are not doing

- **Not extracting the gates.** `tools/*.mjs` stays put. A plugin is available to
  Claude, not to a CI runner, and the moment `npm run verify` depends on
  something installed by a session it stops being the thing CI runs. If a second
  repo ever wants this exact traceability gate, that is an npm package and it gets
  decided then, with a real second consumer in front of us.
- **No config format.** No manifest describing where the spec layers live, no
  schema, no parameterisation layer. The skills read `specs/` and the repo's own
  content answers the questions. A config file for a value that never varies is
  the thing being removed here, not added.
- **Not generalising `constraints.md`.** A recipe book's storage contract is not
  a method.
- **Not recording which plugin version built a commit.** It would be honest and it
  is not free, and no confusion has happened yet. When a process change would
  read badly against an old commit, the change spec says so in prose.
- **Not one plugin per skill,** and not a marketplace with several plugins on day
  one. One of each until something needs to differ.
- **Not touching `src/`, `specs/features/`, or `docs/screenshots/.`** The series
  is continuous across this change.
- **Not emptying `specs/setup/`.** The bindings need somewhere to live, and a repo
  whose gate thresholds are only knowable by reading a plugin is worse off.

## Data

**No change to the `localStorage` shape**, and no change to any file the app
loads. Nothing shipped to the browser is touched.

## Risks

- **The test bed's own loop gets slower.** Iterating on process now means two
  repositories and a reinstall. Held by pointing the marketplace at a sibling
  checkout during development, so a skill edit is live in the next session with no
  publish step; tags happen when something settles. This is the risk most worth
  arguing with, because fast process iteration is what this repo is *for*.
- **The soul/binding line will be litigated on every future edit.** The pytest
  test above is the whole defence, and it is a judgment call wearing a rule's
  clothes.
- **Bleed, in the quiet direction.** A "generic" document that assumes Node,
  Gherkin *and* a browser will read as portable right up until the second repo
  exists. The Gherkin assumption is declared above; anything else that survives
  into the plugin without being declared is a defect.
- **A plugin version drifts from the repo that follows it.** An old commit here
  was built under a process that has since changed, and nothing records which.
  Accepted, deliberately, above.
- **"It looks fine" and "it is fine" are indistinguishable here,** exactly as in
  0016. The acceptance pass has to be the loop actually running, not the app
  still working.

## Acceptance checks

1. `npm run verify` is green, with output identical to before the change.
2. A fresh session in this repo: `refine-spec` fires, and reads the personas and
   workflows without any copied setup document present.
3. Grep the plugin for `todo-change`, `recipe`, `Nell`, `Theo`, `npm run`,
   `tools/`, `localStorage`: zero hits.
4. Grep the trimmed `specs/setup/` for anything that is neither a binding nor an
   app constraint: the four moved documents are gone, nothing else is.
5. Run one small real change through the whole loop — issue, spec, implementation,
   clip, pull request. The only `specs/setup/` file touched, if any, is the
   bindings one.
6. Point the marketplace at a sibling checkout, edit one skill, start a new
   session: the edit is live.
7. A change spec written from the plugin's template comes out naming this repo's
   persona, this repo's always-promises and `localStorage` — the placeholders are
   filled, not left as angle brackets, and nothing about the finished document
   reads as more generic than 0027 does.
8. `record-clip` produces a GIF from the plugin's copy of `clip.py` and writes it
   to `docs/screenshots/` as before.
9. A scratch repository with only its own `specs/personas/` and
   `specs/workflows/`, the plugin enabled, and no setup documents at all: the loop
   reaches an approved change spec.
