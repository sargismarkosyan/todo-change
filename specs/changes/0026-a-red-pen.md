# Spec 0026: A red pen

- **Status:** proposed
- **Issue:** #21

## Who this is for

Theo, in [`get-something-to-cook`](../workflows/get-something-to-cook.feature),
at the step the workflow calls *"the model proposes, I take the lines I want and
leave the rest"* — reading a draft before any of it is in the book.

It also leans on the always-promise **Trustworthy** in [`spec.md`](../spec.md):
what is on the card is what he decided, and a contradiction he did not notice
putting there is the version of untrustworthy that survives for months.

No workflow file and no persona file changes. Correcting a written line is
`cook-and-correct` territory, but that attempt happens with a pan going and one
thumb, and drafting is neither — tagging this feature with that workflow to make
the map look fuller is the bad tag
[process.md](https://github.com/sargismarkosyan/livespec/blob/main/method/process.md#a-technical-change-that-serves-no-workflow-is-correct-not-a-gap)
warns about.

## The job behind the request

He reads a proposed ingredient list the way he reads a shopping list: one entry
per thing, one amount each. When the same thing appears twice with two amounts,
whichever he takes is a guess he did not know he was making — and the fast path
takes both, so the book ends up holding a contradiction that reads, weeks later,
as two separate ingredients.

The literal ask was *don't propose it twice*. The job is **don't let a machine
put something into my book that I did not decide.**

## Why now

Nothing today lets the model say *"that should be 300g, not 200g."* The prompt
tells it "never repeat a line that is already there, and never move one", and
the merge at `src/suggesting.mjs:218` drops any proposal whose text already
matches a line. So a disagreement about an amount has exactly one exit: a second
line beside the first. That is what #21 is a screenshot of.

The cost lands twice. On a part-written recipe the model's corrections are
silently thrown away, and the app looks like it drafted badly. On a bare one they
arrive as duplicates, and `Take all` writes both in without anybody reading.

## The end value

The model can say what it actually thinks about the recipe — add this, change
that, take that one out — and Theo decides each one, a press at a time. Nothing
it thinks reaches the book on its own, which is the part that does not change.

**How we would know it worked:** a draft on a part-written recipe stops proposing
a second line for something already listed, and the corrections that used to be
discarded now arrive somewhere he can see and refuse.

## What changes

- A proposal is no longer always a new line. It has a **kind**: add, change, or
  remove. A missing or unrecognised kind is an add, so a model that ignores the
  field behaves exactly as it does today.
- A **proposed change** draws the existing line struck through with the new text
  beneath it, dashed. One press takes both halves.
- A **proposed removal** draws the line struck through, with a press to take it.
- Until a press, the recipe is untouched — a struck line is still stored, still
  there after a reload, and still there if the draft is turned down.
- A change or removal naming no line, or naming a line another proposal already
  marked, is dropped. It is never re-read as an addition.
- `Take all` applies every kind in one press.
- The prompt gains the three kinds, and one sentence for #21's literal symptom:
  list each ingredient once with one amount, and change what is already listed
  rather than adding a second line for it.

**Rules added or changed** — the `@rule:` ids in `specs/features/`:

| Rule id | Feature file | New or changed |
|---|---|---|
| `draft-can-change-a-line` | `features/suggesting/marking-up.feature` | new |
| `draft-can-take-a-line-out` | `features/suggesting/marking-up.feature` | new |
| `a-mark-up-the-app-cannot-honour-is-dropped` | `features/suggesting/marking-up.feature` | new |
| `the-lot-includes-the-mark-ups` | `features/suggesting/marking-up.feature` | new |
| `draft-does-not-touch-what-is-there` | `features/suggesting/placing-a-draft.feature` | changed — reworded to be about *added* proposals only; id and examples unchanged |

## What we are not doing

- **No amount parser.** The app never reads a quantity off the front of a line.
  Two proposals in one answer naming the same thing are invisible to it, and
  that half of #21 is answered by the prompt sentence alone — which is not
  assertable, and is stated here rather than hidden.
  [`recipes/spec.md`](../features/recipes/spec.md) and
  [`suggesting/spec.md`](../features/suggesting/spec.md) both refuse the parser;
  this does not reopen it.
- **No field for what a line names.** Considered, as the honest way to catch two
  proposals for the same ingredient. Dropped: acting on it means the app either
  hides a disagreement or deletes a genuinely distinct line when the model names
  it badly, and both are worse than the bug.
- **The model still cannot reorder.** Moving a line stays Theo's, by grip or by
  arrow key — [`moving-a-proposal.feature`](../features/suggesting/moving-a-proposal.feature)
  is untouched.
- **A proposal still cannot be edited before it is taken.** Ruled out by 0009 and
  still ruled out; a proposed 300g is taken or it is not.
- **Nothing marks a taken line as the model's.** Unchanged from 0009, and still
  a known cost.
- **`Take all` is not withheld while a removal is standing.** Considered — a
  removal is the one thing here that cannot be walked back. Dropped because a
  `Take all` that quietly skipped part of the draft is a worse lie than a sharp
  press, and it is already a second control that is never the default. This is
  the line in this spec most worth arguing with.

## Data

**No change to the `localStorage` shape.** A proposal is on screen and nowhere
else, exactly as before; a kind is a property of an answer in memory and is never
written. Accepting a change rewrites one line's `text`; accepting a removal drops
one line from a group. Both are writes the app already makes by hand today, so
nothing stored can arrive in an old shape.

## Risks

- **A removal cannot be undone.** There is no undo anywhere in this app, and this
  is the first time anything other than Theo's own hand proposes deleting his
  text. Held by three things and no more: the line is struck through before
  anything happens, nothing goes until a press, and the press is per line.
- **`Take all` plus a removal is the sharpest edge in the product.** One press
  can now delete lines he typed. Deliberate, argued above, and the thing to watch
  in the acceptance pass.
- **Return** — the always-promise. A struck line is still stored: a reload
  mid-draft must show the recipe intact with the draft gone, not a recipe with
  lines already missing. Worth checking by hand, not only in tests.
- **A model that gets the index wrong changes the wrong line.** Same exposure the
  index has carried since 0011, now with sharper consequences. Mitigated only by
  the change being visible before it is taken.

## Acceptance checks

1. On a recipe with `200g plain flour` and `3 apples`, ask for a draft. A
   proposed change draws the old line struck with the new text beneath; the
   recipe underneath is unchanged.
2. Reload mid-draft. Both original lines are there, and the draft is gone.
3. Take a proposed change with one press. The new text sits where the old one
   was, and the rest of the group has not moved.
4. Ask for a draft, then turn it down. Every struck line is intact.
5. Take a proposed removal. That line goes and nothing else does.
6. `Take all` on a draft holding one of each kind: all three land in one press.
7. On a part-written recipe, ask for a draft twice. Nothing already listed comes
   back as a second line with a different amount.
