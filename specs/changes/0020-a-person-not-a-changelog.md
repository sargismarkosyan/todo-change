# Spec 0020: A person, not a changelog

- **Status:** proposed
- **Issue:** none — direct request

## Who this is for

**Not Nell.** Nothing on screen changes. It serves whoever opens `nell.md` to
settle an argument — the agent checking whether a request is for this person, and
the human reviewing that check. A technical change that serves no workflow is
correct rather than a gap; this is one, and says so here.

## The job behind the request

Reading the persona to find out **whether a change is for Nell**, without first
sorting the description of a person from the record of how that description
changed.

## Why now

`refine-personas` was given the design-persona rules this week — Goodwin's
behaviour-over-biography, NN/g's persona types, Indi Young on invented detail.
Run against `nell.md`, the same finding came back from four of the six tests, and
it was not decoration: **fifty-one of a hundred and fifty lines were amendment
archaeology.** Paragraphs that exist to say what an earlier sentence used to say
and why it was changed — *"This paragraph used to be half a sentence at the end
of What annoys them"*, fourteen lines on a third-line counting proxy that had
already fired and been abandoned, nine on why *"typing it out is how it ends up
in your words"* was amended in 0009.

Every one of those arguments is already in the frozen change spec that made it —
0006, 0009, 0014, 0015, 0004. This is [0019](0019-git-remembers.md)'s rule one
layer down: the record of why something changed lives in the change that changed
it, not in the file it changed.

## The end value

The persona answers *is this for Nell?* in one read, and every line in it is
something she does, decides or refuses.

**How we would know it worked:** a spec that cites the persona quotes a rule,
rather than a paragraph about a rule that used to say something else.

## What changes

`specs/personas/nell.md`: **150 lines → 99.**

| Cut | Lines | Why |
|---|---|---|
| *"This paragraph used to be half a sentence…"* | 4 | 0018 explains its own edit |
| *The third-line signal fired…* | 14 | The proxy had fired and the file said so; the thing it proxied for is kept as a test |
| *"Typing it out…" is amended, not deleted* | 9 | 0009 holds the argument; the rule it left behind is kept |
| *Archives, and why this reads differently now* | 13 | An argument with a persona deleted in 0019; the surviving sentence moved up |
| Prose compression across the rest | 11 | Same rules, fewer words |
| Downward links to `features/**` | 4 refs | The persona is upstream of features; linking down inverts the dependency |

Added, and the only new claim in the file:

> **A lightweight persona** — one tester's reports, no research. Where it does
> not answer, ask; do not extrapolate.

One line, not a paragraph: it is not something Nell does, so it earns its place
only by telling the reader what to do when the file runs out. The provenance
itself belongs here, in the change spec that gathered it.

**No boundary moves.** Everything ruled out before is ruled out now, in the same
words: teams, meal planning, nutrition and scaling, importing, multi-device,
ticking, rating, timing, scaling, servings, logging, nutrition panels,
photographs, settings screens.

**Rules added or changed:** none. No `.feature` file and no `@rule:` id is
touched.

## What we are not doing

- **Moving a single boundary.** A cut that quietly widened one would be the exact
  failure `refine-personas` refuses. The diff is a length change, not a scope
  change.
- **Touching `specs/workflows/`.** What Nell attempts lives there and is
  unchanged; this file stopped short of listing tasks and still does.
- **Deleting the change specs the cut material came from.** They are frozen,
  they hold the arguments, and they are now the only place those arguments live.
- **Rewriting `personas/README.md`.** The persona-type declaration goes in the
  persona, where somebody citing it will actually see it.

## Data

None. No `localStorage`, no `src/`, no feature file.

## Risks

- **The operative half of an amendment could go with the archaeology.** Checked
  one at a time. Three tripwires are kept verbatim in meaning — *a popover that
  asks a question instead of offering a press*, *a star that grows a number, a
  second state, or a prompt*, and *provenance protected by acceptance rather than
  by typing*. One is deliberately gone: the "third line" count, which the file
  itself called a proxy and which had already fired. What it stood for is now the
  test — **do you have to go somewhere and decide before you can use the app?**
- **A shorter persona is easier to widen unnoticed.** Fifty-one lines of scar
  tissue were also fifty-one lines of evidence that this file gets argued with.
  The mitigation is the git history and this spec, which is the same mitigation
  0019 accepted.
- **Declaring the persona lightweight invites dismissal.** It is meant to: a
  proto-persona treated as research is the failure NN/g names, and this repo has
  never met a second user.

## Acceptance checks

1. `wc -l specs/personas/nell.md` → 99.
2. `npm run verify` → green.
3. Read *What they will never do* and *Not for* against the old file: the same
   things are ruled out, in the same words.
4. `grep -n "features/" specs/personas/nell.md` → nothing. The persona points up
   and sideways, never down.
5. The file says which kind of persona it is, in its first screenful.
