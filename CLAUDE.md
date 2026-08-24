# CLAUDE.md

`todo-change` is a **test bed for spec-driven development**. The app being built
— a recipe book since version 4, a todo list before it — matters less than the
process: every change starts as a written spec, gets implemented in one small
step, and is captured as one commit. The deliverable is a **series of animated
GIFs**, one per version.

The repo is written **only by AI**. The human uses the app, reports what they
find, and approves specs.

## The process is a plugin

The loop, the rules, the git conventions, what the gates mean, the six skills and
the spec templates all live in
[**livespec**](https://github.com/sargismarkosyan/livespec) — enabled here in
`.claude/settings.json`, and shared with any other repository running the same
process. **Read it; it is not optional context.**

**What stays here is what the method leaves to the repository**: the commands,
the thresholds, the CI wiring, and this app's own decisions.

| | |
|---|---|
| Commands, thresholds, CI, the settings that live on GitHub | [specs/setup/README.md](specs/setup/README.md) |
| No backend, localStorage, no build step — and why | [specs/setup/constraints.md](specs/setup/constraints.md) |
| How the spec layers fit together | [specs/README.md](specs/README.md) |
| Who the app is for | [specs/personas/](specs/personas/README.md) |
| What they actually do with it | [specs/workflows/](specs/workflows/README.md) |
| The arc across months, and the seams | [specs/journeys/](specs/journeys/README.md) |

**The line between the two:** if a sentence could survive a repository with
pytest and a Makefile, it belongs in the plugin. If it names a command, a
filename, a threshold or a language, it belongs in `specs/setup/`. A process
improvement that lands as a commit here is in the wrong repository.

## The loop

1. **Human** tests the app and reports what they found, in chat.
2. **AI** files researched GitHub issues — the `feedback` skill.
3. **AI** writes the spec — the `refine-spec` skill. Gherkin rules tagged
   `@planned`, plus a numbered change spec in `specs/changes/`.
4. **Human** approves it.
5. **AI** implements, drops the `@planned` tags, writes the tests, commits green.
6. **AI** records the version's GIF — the `record-clip` skill — and opens the PR
   with it in the body.
7. **Human** merges and uses it.
8. **AI** closes the issue, saying what was decided and why. Back to 1.

## Rules

The full set is
[the method's](https://github.com/sargismarkosyan/livespec/blob/main/method/process.md#the-rules).
The ones worth having in front of you:

- **Spec before code.** No implementation without an approved change spec, and no
  change spec without `refine-spec` first — a request is not a spec.
- **One change spec = one step = one version.** Never bundle unrelated changes.
- **A workflow or persona change is confirmed on its own**, before the spec
  carrying it is approved. If the human reviews one thing in a round, it is this.
- **Feedback is never fixed on the spot.** Issue, then spec, then commit.
- **No silent scope growth.** Found something else broken? Its own issue.
- **Every commit must pass `npm run verify`.** Each one is a screenshot candidate.
- **Rule ids are permanent.** Reword a `Rule:` line freely; changing its
  `@rule:<id>` orphans every test pointing at it.
- **Never touch `src/` from a skill.** Every skill stops at the spec.
- **`main` is protected.** Branch, then land it by pull request. `Verify` must be
  green to merge.
- **Close the issue when the job is answered**, not when its literal request is
  built. Then `git rm` any `docs/feedback/` image it embedded.
- **A pull request shows what changed** — an animated GIF from
  `docs/screenshots/`, recorded on the branch, embedded by a raw URL pinned to
  the commit. A frozen frame of something happening is not one.

## Commands

```sh
npm run verify   # traceability + tests + 95% coverage — what CI runs
npm run trace    # traceability only
npm test         # tests + coverage gate
npm run serve    # http://localhost:8000
```

## Layout

```
index.html            the app — the only page
src/                  app modules and styles
specs/setup/          the bindings, and this app's constraints
specs/personas/       who it is for — one file each, @persona: tagged
specs/journeys/       the arc and the seams — prose, never asserted
specs/workflows/      the bounded attempts, in Gherkin, each walked by a test
specs/                spec.md, features (Gherkin), changes
tests/                unit/, behaviour/ and workflows/
tools/                gherkin.mjs, trace.mjs, test.mjs, report.mjs
.github/workflows/    CI and Pages deploy
docs/screenshots/     the series — one animated GIF per version
```

Live: <https://sargismarkosyan.github.io/todo-change/> · Issues on
`sargismarkosyan/todo-change`, via `gh`.
