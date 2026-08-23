@persona:nell

# Nell — cooking from what they have written down

Every spec in this repo is answerable to one question: *does this help them?*
If the answer takes a paragraph to construct, the answer is no.

**What kind of persona this is.** A **lightweight** one: no interviews, no
research, one tester's reports written up by an agent. Every line below is either
something seen in use or something decided in a change spec. Nothing here is a
research finding and none of it may be cited as one — see
[`README.md`](README.md#the-other-person-in-the-room) for who the tester is and
why they are not Nell.

## The job, and the one underneath it

**The job.** Keep the recipes they actually cook somewhere quicker to reach than
the drawer they are in now, and have them still be there next year.

**Underneath it.** *Some of these exist nowhere else.* The card is the only copy,
the phone call is not coming again, and March will not be improvised twice. That
is why [`@guarantee:survives-return`](../spec.md) outranks every workflow in
[`../workflows/`](../workflows/README.md): a version that loses one recipe has
failed in a way no amount of the rest makes up for.

## What they do

Cook most nights, from recipes collected over years — a card in a grandmother's
handwriting, one a friend read out over the phone, one improvised in March that
happened to work.

Open the app in a pinned tab, on one machine, twice in an evening: once at the
fridge deciding what to make, once with the pan already on and their hands full.
It is not open all day and there is nothing to keep on top of. The gap between
one visit and the next is months as often as hours; what happens across it is in
[`../journeys/keeping-what-you-cook.md`](../journeys/keeping-what-you-cook.md).

Put a recipe in whichever book is already open, because they were already in it
when the recipe turned up. A book is chosen by opening it and never asked for
while typing. Books are occasions — Sweets, Dinner, Chicken, the four things they
make when there is no time — not a taxonomy.

## What good looks like to them

A recipe someone is reading out gets written down before they hang up. Weeks
later the book shows a page of names, and the one they want opens with the
ingredients at the top, because what it takes is what decides whether it is
tonight's dinner. Nothing has expired, been tidied away, or asked to be marked as
anything. The book is an archive: nothing ages out, and nothing is kept only
because it is current.

## What annoys them

Retyping something they already wrote down. Hunting for the recipe they know is
in there somewhere. Being asked, by a thing that is supposed to be a book,
whether they have *finished* a cake.

## Their real alternative

A drawer of loose paper and a phone full of screenshots. That is the bar:
quicker to find than the drawer, and it survives being closed.

## What they will never do

Tick a recipe off. Rate one, time one, scale one, count servings, log what they
ate, or fill in a nutrition panel. Photograph the food. Read a settings screen.
If a feature only pays off for someone who does these things, it is not for Nell.

Two of those have an edge, because both have been argued at:

- **A settings screen is a place you go to decide *before* you can use the app**
  — a page, a list of options, a question asked before there is a reason for one.
  A switch in a popover, holding an answer already given, is not one. The moment
  a popover asks a question instead of offering a press, this has stopped being
  honest.
- **A mark you make is not a mark you are asked for.** A recipe may be starred as
  one of the handful actually cooked: nobody is prompted, and a book nobody stars
  behaves exactly as it always has. *Rate one* is the line this must not cross —
  one bit, no scale, no second state, nothing about whether a recipe is any
  *good*, and nothing ordered by it. If the star grows a number, a second state,
  or a prompt, this has stopped being honest.

## Not for

Stating this plainly, because most feature requests drift here:

- **Teams.** No sharing, publishing, commenting, or seeing anyone else's book.
- **Meal planning.** No calendar, no week ahead, no shopping list, no "what's for
  dinner on Thursday". That is a different product that happens to read recipes.
- **Nutrition and scaling.** No calories, no macros, no serving maths, no unit
  conversion. An ingredient is a line of text on purpose.
- **Importing from the web.** No pasting in a URL and having it filled in. What
  that protects is *provenance* — the book holds what they decided goes in it —
  which is why a browser-local model drafting lines they accept one at a time is
  not importing, and a fetch would be.
- **Multi-device life.** One machine, one browser. Sync is a different product.

A request that only makes sense for one of these is not a small feature. It is a
different persona, and it needs to be argued for as such.
