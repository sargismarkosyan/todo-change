# Spec 0025: where the books meet

- **Status:** proposed
- **Issue:** [#30](https://github.com/sargismarkosyan/todo-change/issues/30) —
  "on a home screen the name of the book is shown next to the recepie name
  aligned to right but there is no ribbon to indicate the book"

## Who this is for

Theo, in **[`find-the-one-that-worked`](../workflows/find-the-one-that-worked.feature)**,
at the first of the three ways in — the home, arrived at with nothing in mind —
and at the third, the search, arrived at with a name but not a book. Both are
the ways in that cross books; the middle one, reading down a book's own
contents, is untouched because there is only one book on screen there.

That workflow already owns this: *"Books exist for this and for nothing else.
Their names, their colours and what tells them apart are all recall aids — they
earn their place here or they do not earn it at all."* This is a colour being
asked to earn its place on the one screen where all the books are.

No persona changes and no workflow changes. Nothing about who this is for or
what he attempts moves.

## The job behind the request

**Place a recipe in its book at a glance, on the screens where recipes from
every book are read in one column.**

Stated with no solution in it, that is the whole of it. The reporter proposed a
ribbon; the ribbon is one answer, and there is a second in the same report.

**But the job is smaller than the reason it matters, and the reason is a
system.** The book name is already on every one of those rows, in words, so
nothing here is *unanswerable* today — it is answerable by reading. What is
actually wrong is that **0015 taught a language and the front door does not
speak it.** A colour that means "Sweets" on the binding, and "Sweets" in the
book menu, and nothing at all on the screen that lists Sweets beside two other
books, is not an identity — it is a decoration that happens to be on two
screens. The strongest evidence that it was taught well is the report itself:
the reporter did not ask for a new feature, they reported a *missing* one. They
expected the mark to be there.

**What they do today instead.** Read the name. Six rows, six words, in a
handwriting face at 1.25rem. It works, and that is why nothing has been reported
broken — like the book menu before 0015, it is a small tax rather than a
failure.

**The trigger** is the fridge-door moment `home/spec.md` was built for: standing
at the front door with nothing in mind, looking down a column that mixes every
book on the shelf.

## Why now

**Because the deferral was written down, and it has been called in.** 0015's
*What we are not doing* reads: *"Marking the picks, the results, or the
favourites. They name the book they are in, in words, and 0013 and 0014 both
argue that those rows offer the recipe and nothing else. A colour mark on them
is a defensible idea and a different version."* This is that version, requested
by the only person who uses the app, three versions later. Nothing is broken and
no rule is violated — a spec chose this and said so, and the choice is now being
revisited with evidence it did not have.

**And the evidence is that the expectation formed.** 0015 argued the ribbon
would let somebody say which book they were in without reading. It worked well
enough that its absence reads as a fault on the next screen along. An identity
system with a hole in it costs more than no system: it teaches a shortcut and
then withdraws it exactly where the shortcut would save the most, because the
home is the only screen in this app where two books are ever adjacent.

**What it costs today**, concretely: nothing catastrophic, and this spec will
not pretend otherwise. It costs a word read instead of a colour seen, six times,
on the screen the app opens on. The larger cost is the one with no symptom — a
colour that means something in two places and nothing in a third is a colour
nobody quite trusts, and the next change that wants to lean on it has a weaker
foundation than 0015 thought it was building.

## The end value

The home and a search read as a shelf rather than a list: the rows group by
book by colour, before a single word is read, and the colour a book was given
means the same thing on every screen that names it.

**How we would know it worked:** cover the book names on the home with a hand,
and you can still say which rows belong together and how many books are on
screen. Today that is impossible — three books, six rows, one red. It is 0015's
own test (*"cover the masthead and you can still say which book is on screen"*)
applied to the one screen 0015 left out.

## What changes

**The ribbon end comes to the three lists.**

- **Every row that names the book its recipe is in wears that book's ribbon
  end** — the same mark the book menu has worn since 0015, the same shape, at
  the same outside edge. The favourites, the picks and the results are one row
  drawn three times, and all three get it together.
- **At the outside edge, after the book name.** Where `books__switch::after`
  puts it, and where the reporter already reads book identity as living.
- **The book name stays in the ordinary red.** The colour is a mark beside the
  word, never the word. `.result__book` keeps its hard `--red` rather than
  following `--thread`, and that is correct rather than an oversight: a result
  names a book that is usually *not* the open one, so following the open book's
  thread would actively mislead.
- **A book nobody has coloured wears the red it always has**, exactly as its
  ribbon and its book-menu row do. There is no third state here either.
- **Nothing else about the rows moves.** No reordering, no grouping, no heading
  per book, no change to what opens when one is pressed.
- **The home still has no ribbon.** `the-front-door-has-no-ribbon` is untouched
  and needs no rewording: it is about the band down the binding edge, which says
  which book is *open*, and at the home none is. A ribbon end on a row says
  which book a *recipe* is in, which is a different claim — and the book menu
  has been making it at the home since 0015 without contradiction.

**Rules added or changed** — the `@rule:` ids in `specs/features/`:

| Rule id | Feature file | New or changed |
|---|---|---|
| `every-recipe-naming-its-book-wears-its-colour` | `features/books/a-recipe-says-which-book.feature` | new |
| `colour-is-never-the-only-thing-saying-which-book` | `features/books/telling-books-apart.feature` | changed — an example for the new place |
| `every-book-colour-shows-on-paper` | `features/books/telling-books-apart.feature` | changed — the card joins the page and the ground |

**A new feature file rather than a sixth rule in `telling-books-apart.feature`.**
That file's Background is two books and no recipes, and every example of this
rule would have had to override it with a contents — which
[`specs/README.md`](../README.md) names as the truer signal that a file has
stopped fitting. The subject differs too: that file is a *book* seen on its own
page and on the shelf; this is a *recipe*, read off a list, saying where it came
from.

**`every-book-colour-shows-on-paper` gains a surface.** The mark now sits on a
card (`--card`), which the rule did not cover — it checked the page and the
ground. All six clear 3 to 1 there with room to spare (lowest is green at 4.95,
because the card is lighter than both), so this widens what is asserted without
moving a hex. The reworded Rule keeps its id; its test gains the third
assertion in the implementing change.

Prose specs updated in the same pass: the *Colour* section of
[`features/books/spec.md`](../features/books/spec.md), *The favourites* and *The
picks* in [`features/home/spec.md`](../features/home/spec.md), *What a result
says* in [`features/finding/spec.md`](../features/finding/spec.md), and one new
vocabulary entry — **the ribbon end** — in [`spec.md`](../spec.md).

## The decision the issue asked for

The report offers two mechanisms and asks the spec to pick one and say which
argument it is overriding. **The ribbon end, and neither argument.**

**Colouring the book name is the one 0015 would refuse**, and it is worth being
precise about why, because the obvious reason is wrong. The obvious reason is
contrast: text needs 4.5 to 1 where a graphic needs 3, and the six were only
ever checked at 3. But on a card all six clear 4.5 as well — green, the worst,
is 4.95. **Contrast is not the argument.** The arguments are:

- **Nothing in this app is read in a book's colour.** That is the line in
  `books/spec.md`, and it is what keeps the palette checkable once rather than
  per surface, forever. Colouring a word is not a contrast problem, it is the
  first crack in the property that makes contrast a solved problem here.
- **A coloured word makes `colour-is-never-the-only-thing-saying-which-book`
  hollow.** That rule holds because the colour is a separate object *beside* the
  name. If the colour is applied *to* the name, the two stop being separable and
  the guarantee still technically passes while meaning nothing.
- **Plum next to green on cream, in a column.** 0015 already flagged that
  contrast *between* two book colours is unchecked and cannot usefully be
  checked. Two coloured swatches on adjacent rows are a glance; two coloured
  *words* on adjacent rows are read as a column, which is worse.
- **The mark already exists.** `books__switch::after` is eight lines of CSS and
  already means "this book". Inventing a second mechanism for the same meaning
  is the cost, not the saving.

What this spec *does* override is 0015's **scope**, not its reasoning — and 0015
itself called that a defensible different version.

## What we are not doing

- **Colouring the book name.** Argued above. The word stays in the red every
  name on those rows is written in.
- **The contents rows inside a book.** Every recipe there is in the open book,
  and the ribbon down the binding edge already says which. A mark per row would
  repeat the same fact five times.
- **The masthead at the home.** The report notices that the button still reads
  "Sweets ▾" at the front door, on the screen `the-front-door-has-no-ribbon`
  justifies by saying no book is open, and flags it as the same question. It is
  not this change: the button is the way *into* a book and needs a label, so the
  fix would be a decision about what that label says with no book open —
  a different job, a different screen, and a change nothing in this issue's
  reported symptom depends on. Bundling it would break *one change spec = one
  step*. It gets a fresh issue if it still bothers anybody after this ships.
- **Grouping the lists by book, or heading them.** The rows stay in book order
  then contents order, ungrouped, exactly as
  [`home/spec.md`](../features/home/spec.md) and
  [`finding/spec.md`](../features/finding/spec.md) have them. The colour is what
  makes the grouping visible; drawing the grouping as well would be the second,
  larger change and would give the home a structure it has never had.
- **A count, a filter, or a way to narrow the home to one book.** That is the
  dashboard `home/spec.md` says this is not.
- **Retuning any hex.** The six stay as 0015 left them.
- **Touching `the-front-door-has-no-ribbon`.** Argued above.

## Data

**None.** Nothing is stored, read, or migrated. The colour is already on the
book (`colour`, since 0015) and every one of these rows already has the whole
book object in hand — `home.mjs` carries `{ recipe, book, line }` through
`favouritesIn` and `picksForDay`, and `finding.mjs` does the same for results.
This change reads a field it already holds.

## Risks

- **Six marks in a column, in six colours.** The book menu shows one mark per
  book; the home can show six rows across three books, and the same colour
  repeating down a list is a different visual load from a shelf of distinct
  ones. Deliberate — repetition is what makes the grouping readable — but it is
  the thing to look at in the screenshot pass, not a contrast number.
- **The mark at the end of a wrapping row.** `.result__open` wraps: a long
  recipe name pushes the book name, and `.result__line` already takes a full
  row of its own when a search matched an ingredient. A mark that ends up
  orphaned on its own line, or crowding the matched line, is the layout failure
  here. Check a long name and an ingredient match together, at the narrowest
  width.
- **Ochre against red, again.** 0015 named this pair as the one to watch at
  swatch size. On the home they can now be adjacent rows rather than adjacent
  shelf entries, which is a slightly harder test of the same thing. The answer
  if they collide is still to move one hex, in a separate change.
- **The return.** Nothing touches storage, so there is nothing to say about a
  second tab or an older build. A book with no colour draws exactly as it does
  today.

## Acceptance checks

1. Make three books. Colour one plum and one green; leave the third alone. Star
   one recipe in each.
2. Go to `#/`. Every row under *Favourites* carries a small ribbon end at its
   right-hand edge, after the book name: plum, green, and red for the one
   nobody coloured.
3. The book names themselves are still red — the same red they were before, in
   the same handwriting face. No word is plum or green.
4. Cover the book names with a hand. You can still say how many books are on
   screen and which rows belong together.
5. Look at *Somewhere to start*. The picks are marked the same way.
6. Search for something two books both match. Every result carries its book's
   ribbon end, and the ends differ where the books do.
7. Open a book. The contents rows are unmarked, and the ribbon down the binding
   edge is the one thing saying which book this is.
8. Search from inside the plum book for something in the green one. The result's
   mark is green, not plum — it follows the book named on the row, not the book
   on screen.
9. Give a recipe a long name and search for one of its ingredients, so the
   result shows a matched line underneath. Narrow the window to its smallest.
   The mark stays at the end of the name row and never lands on its own line.
10. Reload. Nothing has changed, because nothing was stored.
