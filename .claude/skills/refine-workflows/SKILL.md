---
name: refine-workflows
description: Refine specs/workflows/ and the guarantee ids in specs/spec.md — the bounded attempts the app is built out of. Use when the workflow list no longer matches what anyone actually attempts: a workflow that is really two, a workflow that is really a guarantee, one nothing implements or nothing walks, one to add, split, retire or re-cut, or a guarantee to declare. Also when `npm run trace` reports a workflow orphan. Writes the workflow files and a numbered change spec, confirms the diff on its own, and never implements.
---

# Refine the workflows

`refine-spec` places a change **on** the map — which persona, which workflow,
which step. That only works while the workflow list is true. This skill edits the
list itself, and the guarantee ids that sit beside it.

**Never touch `src/` or `tests/`.** Never edit what a Rule in `specs/features/`
promises — retagging a feature with what it serves is workflow work, rewriting
its contract is not.

Personas are [`refine-personas`](../refine-personas/SKILL.md). The journey is
[`refine-journeys`](../refine-journeys/SKILL.md). They are gated into this one in
both directions, so expect to hand work across; each is its own change.

## Before anything else, read

- `specs/workflows/README.md` — the definition every workflow is held against,
  and the map paragraph saying which of the six carry the value
- every `specs/workflows/*.feature`, not just the one in question
- `specs/spec.md` — *What it must always be*, the guarantee ids
- `npm run trace`, warnings included. It is the only thing here that has actually
  read the map.
- `git log --oneline -5 -- specs/workflows/`, and the same for `specs/journeys/`.
  A journey older than the workflows under it is drift nothing reports.

## 1. Find the drift

Not a job — `refine-spec` owns jobs. The question here is colder: **where does
the list lie about what people attempt?**

- **What does the file claim?** One line, in its words.
- **What is actually true?** From `specs/features/`, from the app, from what the
  human reports doing. Cite files.
- **Count the features under each workflow.** Eleven is not a busy workflow, it
  is two workflows sharing an id. One is usually not a workflow at all.
- **Drift or decision?** Drift is the list falling behind a product that already
  moved — writing it down finishes it. A decision changes what the product is
  going to be, and needs arguing in the change spec.

## 2. Hold it against the definition

**A workflow is a bounded attempt: a trigger, some steps, an end state you can
stand at and say "done."** That is the whole test, and it is the one thing this
skill exists to apply.

- **No trigger and no end state → it is a guarantee.** An id in `spec.md` under
  *What it must always be*, asserted inside every workflow, never a file of its
  own. *"Look at it. Keep looking at it."* was the tell in 0018.
- **Two triggers or two end states → it is two workflows.** *"This workflow
  half-finishes"* is a file telling you so out loud.
- **A property holding in four workflows of six is not a guarantee**, it is a
  feature of those four.
- **A category is not an attempt.** "Tidy" held six unrelated features because
  nobody could fail to file something under it.

Also update the **map paragraph** in `specs/workflows/README.md` — which
workflows carry the value, and which trade is a bad one. It is evaluative on
purpose and the journey is descriptive; do not let them collapse into each other.

## 3. Walk the gates by hand, then run them

| | |
|---|---|
| every feature names a live workflow or guarantee | error |
| every workflow is claimed by a feature | error |
| every workflow names a live persona | error |
| every workflow is walked by a test in `tests/workflows/` | error |
| every guarantee is claimed by a feature, or is `@planned` | error |
| a journey naming a workflow that does not exist | error |
| a workflow naming no journey | warning |

Walk them first, because the edit that satisfies a gate is not always the honest
one. Three bite this skill in particular:

- **A new workflow has no test yet** — tag it `@planned` and let the implementing
  change drop the tag. That is what the tag is for.
- **A renamed or retired id breaks `tests/workflows/`**, and tests are not yours
  to move. Do not rename in place: leave the old id live, land the new one
  `@planned`, and let the implementing change carry the rename across. A spec
  commit that leaves `trace` red is not a spec commit.
- **Deleting a workflow can orphan a journey reference or a persona.** That is
  the sibling skill's file and a separate change; land theirs first, then this.

## 4. Shrink it

- Re-cutting the workflows and declaring a guarantee are two changes. Write the
  first.
- **Deleting beats shelving.** Since [0019](../../../specs/changes/0019-git-remembers.md)
  a dropped workflow leaves the tree: the file goes, and the change spec that
  dropped it is where somebody reads what it was and why it went. A file kept
  around to be ignored gets read as current by everyone who was not there.
- Workflow ids are close to permanent. Everything upstream names them.

## 5. Write it, check, hand back

The workflow files and `spec.md`, then a numbered change spec at
`specs/changes/NNNN-<slug>.md` from `TEMPLATE.md`, one past the highest. Feature
*retagging* needed to keep `trace` green belongs in the same commit; nothing else
in `specs/features/` moves.

```sh
npm run trace
```

Green, warnings read rather than skimmed. Commit the spec on its own — `spec
NNNN: <title>`.

**Show the workflow diff by itself, first.** The diff, one line on what it
changes about what they attempt, and what that newly allows or newly rules out in
the product. Ask for that alone in one plain line — never a multiple choice,
never merged with the spec's own approval. Here the workflow edit *is* the
change, so it is the thing to read this round.

Then clickable `path:line` — the change spec first, the workflow files beneath —
and above them only what the files cannot say: the drift found, drift or
decision, what you assumed, what you left for later. Then one plain line asking
for approval, and **stop**.
