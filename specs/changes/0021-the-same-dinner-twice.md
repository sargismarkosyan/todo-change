# Spec 0021: The same dinner twice

- **Status:** proposed
- **Issue:** none — direct request

## Who this is for

**Nell, and Nell is new.** The persona has been replaced rather than amended,
the way [0004](0004-recipe-book.md) replaced Rowan. The id stays `nell` because
every workflow names it and an id is not a description.

The person in the file until now was an archivist: a drawer of loose paper, a
card in a grandmother's handwriting, recipes that exist nowhere else. The person
the product is actually for asks a model for a recipe, cooks from it on his
phone, and improves it a little every time he makes it.

## The job behind the request

Nobody in this repo has ever met Nell, and until this change nobody had asked.
The file was written forward from the product — a recipe book implies somebody
with recipes to keep — and the tester who does exist was never interviewed about
the person he had in mind. What the file described was plausible and unowned.

## Why now

The `refine-personas` skill became an interview this week, and the first thing it
did was ask. Four answers out of eight moved the product, and two of them
contradicted the file outright.

**The interview, in full.** The transcript lives here because the persona holds
conclusions and this holds evidence.

| Asked | Answered |
|---|---|
| Who is Nell? | A guy. Likes to eat well; cooking is not his duty. Checks recipes to make fewer mistakes and get consistent results. Corrects them every time to improve them further. Cooks for himself and family, 2–6. No allergies; a relative is lactose intolerant. |
| Where do the recipes come from? | Tech-savvy: web search and ChatGPT. **Invests nothing in maintaining them** — relies on chat history and the assistant's context. |
| What is he reading from while cooking? | **Phone or tablet, in the kitchen.** |
| What changes when he cooks for 2 vs 6? | **He asks the model to adjust the recipe.** |
| What does he do today to cook something again? | **Asks again, and takes whatever comes back.** |
| When the lactose-intolerant relative eats? | **Asks the model to adapt it.** |
| Does this replace Nell, or join her? | **Replace.** |
| When a correction turns out badly? | Sometimes dislikes the newer version and wants to roll back. *(Noted as behaviour; the mechanism is not this file's business.)* |

## The end value

Every spec in this repo is answerable to *does this help him?* — and it is now a
question about somebody who exists, answered by someone who can be asked again.

**How we would know it worked:** the next spec argues from what he does rather
than from what a recipe book implies about its owner. Failing that, the first
spec that tries to argue from the old archival premise will not be able to find
it in the file.

## What changes

`specs/personas/nell.md` — replaced. He/him throughout; the file used they/them
for someone whose pronouns had never been given.

**The three findings that move the product:**

1. **The competitor is a chat, not a drawer.** *"Asks again, and takes whatever
   comes back"* means the pain is not retrieval and not preservation — it is
   **inconsistency**. The product exists so the version that worked is the one he
   cooks next time. The bar is now *faster than asking again, and the same answer
   every time*, which is a harder bar than "quicker than the drawer" and a much
   clearer one.
2. **The archival claim is dead, and something better replaces it.** *"Some of
   what is in here exists nowhere else"* was the largest sentence in the file and
   the stated reason `@guarantee:survives-return` outranks every workflow. It is
   false for this person: a model will hand back a recipe forever. What it will
   never hand back is the version he converged on — his quantities, his oven, the
   step he reordered standing at the hob. `spec.md` is amended in this change to
   say that instead, because it cited the persona directly.
3. **It is a phone product.** He writes and reads on the same phone, which keeps
   *one machine, one browser* and the no-backend constraint exactly as they were
   — the machine is a phone. Nothing about that is free: see the cascade below.

**Boundaries that moved:** none outward. *"Scale one"* and *"count servings"*
leave the never-list as personal habits — he scales most times he cooks — and
survive as a product boundary with a stated reason: **he asks a model and accepts
what comes back, so the arithmetic never enters the app.** The dairy case
resolves the same way, which is why nothing about diets appears in the product.

**Rules added or changed:** none. No `.feature` file and no `@rule:` id is
touched by this change.

## What we are not doing

**The cascade, named rather than started.** A persona replacement invalidates
things downstream of it, and each is its own version:

- **The six workflows** describe a desktop archivist. `find-a-recipe` is written
  around browsing a contents page; for him, finding is nearly always *the one I
  cooked before*. `correct-a-line` is filed under maintenance in
  `workflows/README.md` — for him it is the core loop and where the value is.
  That re-cut is `refine-workflows`, and it is the next version, not this one.
- **Phone-shaped features.** Drag-to-reorder (0012), the three-seconds-no-mouse
  claim in `name-a-recipe`, the pinned-tab framing, and the layout decisions from
  0005 onward were all made for a desktop. None is touched here.
- **Which model.** He uses ChatGPT; the app uses the browser's own model (0009).
  Whether those are the same product promise is a real question and it is not
  this file's to answer.
- **Rollback.** He sometimes wants the previous version of a recipe. Recorded as
  behaviour; whether the product answers it, and how, is `refine-spec`'s.

## Data

None. No `localStorage` shape, no `src/`, no feature file.

## Risks

- **A replaced persona invalidates work already shipped.** Twenty versions were
  argued against the archivist. Most of the product survives the swap — a book of
  recipes you can read on a phone is still what he needs — but the arguments for
  parts of it no longer hold, and the honest position is that they must be
  re-argued rather than assumed.
- **The phone finding is the expensive one.** It costs nothing in constraints and
  a great deal in interaction: this repo has been designing for a pointer.
- **One interview, one interviewee, and he is not the cook.** The tester
  described somebody he knows well; that is one step better than a persona
  written forward from the product, and one step short of research. The file says
  so in its own second paragraph.

## Acceptance checks

1. `npm run verify` → green.
2. `specs/personas/nell.md` says he/him throughout and names the alternative as
   asking the model again.
3. `grep -n "exists nowhere else" specs/spec.md` → the sentence is about *his
   version*, not about the recipes.
4. Read *Not for*: nothing is newly allowed, and serving maths carries its new
   reason.
5. The interview transcript is in this file and nowhere in the persona.
