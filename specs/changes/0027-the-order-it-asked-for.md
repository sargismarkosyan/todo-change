# Spec 0027: The order it asked for

- **Status:** proposed
- **Issue:** #22

## Who this is for

Theo, in [`get-something-to-cook`](../workflows/get-something-to-cook.feature),
at the step the workflow calls *"the model proposes, I take the lines I want and
leave the rest"* — reading a drafted method before deciding whether it is worth
cooking from.

No workflow or persona file changes. It is the same step
[0026](0026-a-red-pen.md) sits in, and the same feature area.

## The job behind the request

He reads a proposed method the way he will cook it: top to bottom, in order.
That reading is the whole decision — a draft is judged in the twenty seconds
before he takes it, and the only thing he can judge it on is whether it reads
like something a person would do.

A method that says to serve the cake before folding the eggs in does not read as
a recipe with one line in the wrong place. It reads as a bad draft. So the cost
is not a tidy-up he has to do afterwards; it is that a perfectly good answer
looks like a wrong one, and the fast path writes the wrong order down.

## Why now

`placeOf()` clamps every requested position into the group *as it stands*, and
on a recipe with nothing under it the group is empty — so **every index clamps
to 0**, every proposal falls into one bucket, and they are drawn in whatever
order the model happened to emit them. On the case this whole feature exists
for, the position field does nothing at all.

Reproduced against the current branch, not the version the issue was filed
against — the model asked for 1, 2, 3, 4, 10, 5, 6 and the app drew them in that
order, putting *serve immediately* fifth of seven. Its indices were sound; only
the emission order was jumbled.

It is not only the empty case. Any proposal past the end of the current group
joins the same bucket, so a recipe with two lines and seven proposals keeps the
model's ordering for the first two and heaps up the rest.

[Spec 0011](0011-in-its-place.md) bought the position field precisely so nobody
would have to drag each accepted line into place. On an empty recipe it has
never worked.

## The end value

A drafted method reads in the order it would be cooked, so he can tell a good
draft from a bad one by reading it — and `Take all` writes down a method rather
than a heap.

**How we would know it worked:** a draft on an empty recipe stops needing to be
dragged into order after it is taken.

## What changes

- Proposals landing at the same place sit in **the order they asked for**, not
  the order the model wrote them in.
- A place that is not there — missing, negative, a word — still lands last, and
  those still keep the order they were drafted in, since there is no position to
  sort them on.
- A genuine tie, two proposals naming the same position, still keeps the drafted
  order. Unchanged, and still asserted where it already was.

**Rules added or changed** — the `@rule:` ids in `specs/features/`:

| Rule id | Feature file | New or changed |
|---|---|---|
| `proposals-sit-in-the-order-they-asked-for` | `features/suggesting/ordering-a-draft.feature` | new |

`placing-a-draft.feature` is untouched: it was at 115 lines of its 120 soft
limit, and *what order several proposals sit in* is a different question from
*where one proposal goes*, so the new rule is a new file rather than a fourth
rule in that one.

## What we are not doing

- **Not reading the order out of the step text.** The digits the model wrote
  into "10 Serve immediately" would recover the order, and using them is the
  parser this repo has refused twice — and #23 wants those digits gone anyway.
  Sorting on the index the model gave in its own field needs no parser at all.
- **Not taking the numbers out of the step text.** That is #23, it is a prompt
  question rather than an ordering one, and it cannot be verified from here.
  See *What this does to #23*.
- **Not asking the model twice**, and not re-prompting for an order it already
  gave correctly.
- **Not sorting the group itself.** Lines Theo wrote keep their positions
  exactly; only proposals sharing a place are ordered against each other.
- **Not touching the clamp.** A place past the end still lands last. The bug is
  that clamping *also* discarded the order, not that clamping is wrong.

## What this does to #23

[#23](https://github.com/sargismarkosyan/todo-change/issues/23) is the other half
of the same screenshot: every proposed step carrying its own number in its text,
so the card reads *"5. 10 Serve immediately"* — the drawn number and the written
one disagreeing.

**This change makes that symptom quieter without fixing it, which is worth
saying out loud.** Once proposals sit in the order they asked for, the model's
written 1…6 line up with the gutter's 1…6 and only the line that asked for 10
still disagrees. Anyone reading the card after this ships will see one odd line
where there were three, and could reasonably conclude #23 went away.

It has not. A second numbering system on the same line is still there, and it is
still written into the book once accepted — where it goes stale the first time a
step is moved. #23 stays open, and the *"first, just check"* it asks for is still
owed: it needs a real on-device model, which no test in this repo can supply,
because a fake model returns exactly what the test told it to.

## Data

**No change to the `localStorage` shape.** Proposals are never stored. What
changes is the order they are drawn in, and therefore the order they are written
in if they are accepted — which is an ordinary group write the app already
makes.

## Risks

- **Low.** One stable sort, on a list that is rebuilt from the answer every time
  a draft arrives. Nothing stored can be in an old shape, because nothing here
  was ever stored.
- **The examples already green are the real check.** Four existing examples
  across `placing-a-draft.feature` assert placement and tie behaviour; all four
  must read exactly as they do now, and were confirmed to before this spec was
  written.
- **Return** — unaffected. A draft does not survive a reload and never did.

## Acceptance checks

1. On a recipe with nothing under it, ask for a draft. The method reads in an
   order somebody could cook in, top to bottom.
2. `Take all`, then read the method. Same order, now written down.
3. On a recipe with two steps already in it, ask for a draft. The two lines
   already there have not moved, and the proposals around them read in order.
