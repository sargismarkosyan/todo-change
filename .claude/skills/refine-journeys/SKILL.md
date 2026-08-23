---
name: refine-journeys
description: Refine specs/journeys/ — the prose layer carrying the arc across months and the seams between workflows. Use when a journey has gone stale since the workflows under it moved, when a seam belongs to no workflow and nothing holds it, when a journey needs adding for a persona or retiring with one, or when a journey has drifted into being a longer workflows README. Also when `npm run trace` reports a dangling journey reference. Writes the journey and a numbered change spec, confirms the diff on its own, and never implements.
---

# Refine the journeys

A journey is the one living layer nothing asserts. It carries what no `.feature`
file can hold: the arc across months, the timescales, and above all the **seams**
— what happens in the gap between two workflows, where neither one is at fault.

That is also why it rots quietly. The workflows under it move, every gate stays
green, and the journey goes on describing a product that changed two versions
ago. **Nothing reports this**, which is what this skill is for.

**Never touch `src/`, `tests/`, or `specs/features/`.** Never write Gherkin here.

Workflows are [`refine-workflows`](../refine-workflows/SKILL.md); personas are
[`refine-personas`](../refine-personas/SKILL.md). Each is its own change.

## Before anything else, read

- `specs/journeys/README.md` — orientation not contract, and the warning-hygiene
  norm this folder owns
- every journey file
- `specs/workflows/README.md` and the workflow files the journey names — this is
  the comparison the whole skill turns on
- `git log --oneline -8 -- specs/workflows/ specs/journeys/`. If the workflows
  moved after the journey did, assume the journey is wrong until you have read
  both.

## 1. Find the drift

- **Which workflows does it name?** That line is the only machine-readable thing
  in the file. Check every id still exists and that the order it lists them in is
  still the order they are first reached.
- **What changed under it?** Walk each named workflow's file against the
  paragraph describing it. A workflow that was re-cut, split or retired since the
  journey was last touched is where the lie will be.
- **Which seams are being carried?** Name them. A journey that has stopped
  carrying seams and timescales has become a longer workflows README and should
  be deleted rather than maintained — say so if that is what you find.
- **Drift or decision?** Drift is the prose falling behind workflows that already
  moved. A decision is a new arc, a new seam somebody wants closed, or a journey
  for a persona who did not have one.

## 2. Keep it in its own layer

Three ways this file goes wrong, and the test for each:

- **A checkable sentence.** If something here could be asserted, it belongs in a
  workflow. Markdown, never Gherkin — the layer must not wear the costume.
- **A judgment about which workflow matters.** That is the map paragraph in
  `specs/workflows/README.md`, which is evaluative on purpose. This file is
  descriptive: what happens, in what order, over what timescale. The two must not
  collapse into each other.
- **A seam that is really a defect.** If the gap between two workflows is
  somebody's fault, it is an issue and a spec, not an arc. Seams are where
  *neither* workflow is at fault; that is the whole reason this layer exists.

**One journey per persona is a rule of thumb, not a law.** The same person can
have more than one arc through the same product. But a second journey has to
carry seams the first does not, or it is a copy.

## 3. The gates, and the one that is deliberately missing

| | |
|---|---|
| a journey naming a workflow that does not exist | error |
| a workflow naming no journey | warning |

That is all of it, on purpose. **Never invent a gate for prose** — nothing here
is asserted, and a check on a judgment call reports something everybody already
knew.

What is *not* gated and is the actual risk: **whether a journey has been looked
at since the workflows under it changed.** That is a git question rather than a
file question. Until it is a check, it is this skill's job, done by hand, and the
change spec should say when the journey was last true.

The warning-hygiene norm lives in this folder and applies to every warning in the
repo: **one that survives two versions either becomes an error or gets deleted.**
Nothing sits in the output being ignored.

## 4. Shrink it, write it, check, hand back

A journey rewrite is one change. Re-cutting the workflows it describes is
`refine-workflows` and a different one — if both are needed, the workflows land
first and this follows, because this file is downstream of them.

The journey file, then a numbered change spec at `specs/changes/NNNN-<slug>.md`
from `TEMPLATE.md`, one past the highest.

```sh
npm run trace
```

Green. Commit the spec on its own — `spec NNNN: <title>`.

**Show the journey diff by itself, first** — the paragraph as it now reads, one
line on what it changes about how the attempts connect, and what that newly
explains or newly stops excusing. Ask for that alone in one plain line: never a
multiple choice, never merged with the spec's own approval.

Then clickable `path:line`, the change spec first, and above it only what the
file cannot say: the drift found, when the journey was last true, what you left
for later. Then one plain line asking for approval, and **stop**.
