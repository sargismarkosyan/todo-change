# Spec 0019: Git remembers

- **Status:** proposed
- **Issue:** none — direct request

## Who this is for

**Not Nell, and nothing on screen changes.** This serves whoever opens `specs/`
next: the agent reading it to write the following spec, and the human reviewing
what it wrote. A technical change that serves no workflow is correct rather than
a gap — see [setup/process.md](https://github.com/sargismarkosyan/livespec/blob/main/method/process.md) — and this one serves none,
so it says so here instead of filing itself under a workflow to fill the box.

## The job behind the request

Reading `specs/` to find out what is true **now**, without first working out
which files are describing a product that no longer exists.

## Why now

[0018](0018-what-it-serves.md) shipped one version ago and created three
tombstones in a single change. Counted today, the fixed points hold: two persona
files of which one is live, three tombstone files, one retired feature area, one
list of spent rule ids, and two tombstone tables inside a living README. The
ratio is the problem, not any one file. Retiring is nearly free at the moment it
happens, and the cost lands on every later read — each of these has to be opened
and dated before it can be ignored, by someone who was not there when it was
shelved.

## The end value

Every file under `specs/` describes the product as it is. Nothing has to be
carbon-dated before it can be trusted, and the folder stops growing a second
layer that exists only to explain the first.

**How we would know it worked:** `ls specs/personas/` returns one persona.
`grep -ri rowan specs/` returns only frozen change specs, which are history and
are supposed to.

## What changes

Deleted outright:

- `specs/personas/rowan.md` — the only `@retired` file in the repo
- `specs/persona.md` and `specs/workflows.md` — redirects for the two files 0018
  split into folders
- `specs/features/RETIRED.md` — the list of spent rule ids
- `specs/features/look/spec.md`, and with it the empty `look/` area
- `specs/workflows/README.md` §§ *What happened to the five* and *And the five
  before those* — the file now ends at *The gates*

Rewritten, so the repo does not go on instructing the opposite of what was just
decided:

- `specs/personas/README.md` — **`@retired` is not a shelf.** It marks a persona
  no workflow names *yet*, a transition lasting one version. A persona the
  product has stopped being for is deleted.
- `.claude/skills/refine-personas/SKILL.md` and
  `.claude/skills/refine-workflows/SKILL.md` — *retire, do not delete* becomes
  *delete, do not shelve*, in both
- `specs/setup/skills.md` and `specs/setup/pipeline.md` — the two sentences that
  cited Rowan as the reason the `@retired` tag exists

**Rules added or changed:** none. This change touches no `.feature` file and no
`@rule:` id.

## What we are not doing

- **Repointing the frozen change specs.** Roughly thirty links across seventeen
  of them now resolve to nothing. Frozen means frozen: editing shipped specs so
  they survive a later decision is the thing that stops them being evidence. A
  reader who follows one gets a 404 and the surrounding paragraph, which already
  says what was there.
- **Removing `@retired` from `tools/trace.mjs`.** The tag keeps one honest use
  and the gate keeps working; no live file wears it now. Deleting the mechanism
  is a code change and would be its own version.
- **Touching `tests/unit/layers.test.mjs`.** Its `rowan.md` is a temporary
  fixture it writes itself to test the loader — it is about parsing a tag, not
  about the persona.
- **Deleting anything in `changes/`.** That folder is history by design and only
  grows. It is where every deleted thing is now explained.
- **A second version to split this up.** Persona, workflows, features and the
  redirects are four folders but one decision, and half of it landed would read
  as an oversight rather than a rule.

## Data

None. No `localStorage` shape, no `src/`, no feature file.

## Risks

- **The argument being overruled was a real one**, written down twice in 0018:
  *history that stops resolving stops being evidence*. This overrules it on one
  ground — git resolves it, and a file sitting in the tree carries no date while
  a commit does. If the dead links turn out to cost more than the clutter did,
  `git show bcaeffd:specs/persona.md` is the whole fix.
- **Rowan is the loss with teeth.** Why this stopped being a todo list is argued
  in [0004](0004-recipe-book.md), which is frozen and stays; the persona file
  was description, and the description is what git has.
- **No gate protects any of this.** `npm run trace` never read the deleted files
  and will not notice if the doctrine drifts back. The only thing holding it is
  the two skills, which is why they are rewritten in this change rather than
  after it.

## Acceptance checks

1. `ls specs/personas/` → `README.md`, `nell.md`.
2. `npm run verify` → green.
3. `grep -rn "RETIRED\.md\|\.\./persona\.md\|\.\./workflows\.md" specs/ | grep -v
   specs/changes/` → nothing.
4. `specs/workflows/README.md` ends at *The gates*; the six are unchanged.
5. `specs/personas/README.md` says what `@retired` is now for, in one paragraph.
