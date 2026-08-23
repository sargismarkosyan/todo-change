# Spec 0024: Four attempts

- **Status:** proposed
- **Issue:** none — direct request

## Who this is for

**Theo, and only Theo.** The six workflows were cut for a persona who kept
irreplaceable recipes. They are replaced by four cut from the two journeys
somebody actually described, and the second persona goes with them.

## The job behind the request

Knowing what the product is made of. The workflow list is what every feature
answers to, and it was answering to an archivist nobody had described since
version 0004.

## Why now

0022 split the journeys in two and 0021 replaced the persona. The workflows were
the last layer still shaped by the old one, and everything downstream — thirty-five
feature files — pointed at it.

**Cut from the journeys, not from the folders.** That is the whole method here:
each attempt is a phase somebody described, which is why none of the four is
named after a part of the app.

| New | From | Ends when |
|---|---|---|
| `get-something-to-cook` | *Deciding* and *Drafting* | a cookable recipe is in front of him, in the app |
| `cook-and-correct` | *Cooking* | the recipe says what he just cooked |
| `find-the-one-that-worked` | *The return* | the recipe is open |
| `throw-something-out` | **nothing** | it is gone |

## The end value

The list says what somebody attempts rather than what the folders contain, and
the one place they disagree is now visible instead of buried.

**How we would know it worked:** a spec proposing work on books has to say which
attempt it shortens, and *"it makes the shelf tidier"* stops being an answer.

## What changes

**Six workflows become four.**

- `name-a-recipe` + `fill-a-recipe-in` → **`get-something-to-cook`**. They were
  one attempt wearing two ids: he asks, takes the lines he wants, and stops. A
  recipe that is only a name is a legitimate place to stop, and filling it in
  later is the same attempt resumed.
- `correct-a-line` → **`cook-and-correct`**, and it is promoted out of
  *maintenance*, where the old README filed it. Both journeys say this is where
  the product is decided. Reading while cooking merges into it: at the hob he is
  not reading *and* fixing as two attempts, he is producing a better version.
- `find-a-recipe` + `organise-the-books` → **`find-the-one-that-worked`**.
  Organising was never attempted for its own sake — in both journeys, book
  names, colours and what tells them apart only ever pay off when he is trying to
  get back to something.
- `throw-something-out` survives unchanged in shape.

**Thirty-five feature files retagged.** Nothing about what they promise moves;
no `@rule:` id changes.

**Six walkthrough tests renamed and retargeted** to the four ids — `writing-one-down`,
`taking-a-draft`, `at-the-hob`, `getting-back-to-it`, `the-shelf`,
`throwing-it-out`. Their bodies are untouched: the same walks, regrouped. Two
files may walk one workflow; the gate asks for at least one.

**`specs/personas/nell.md` is deleted.** No workflow names her once the list is
cut from Theo's journeys, and this repo deletes rather than shelves. Every
reference in the feature specs now points at `theo.md`.

**The ranking paragraph is rewritten.** *Naming a recipe and finding one are
where the value is* becomes **correcting at the hob is where the value is**,
which is what both journeys say.

## What we are not doing

- **Inventing a journey phase for throwing things out.** No arc reaches the
  moment somebody decides a dish is not worth keeping; journey 2's open questions
  ask exactly that. Writing a phase to justify the features would be the thing
  `refine-workflows` refuses. The workflow says so in its own file and carries
  the standing warning.
- **Deleting the deleting features.** They work, they are specced, and the
  honest options — a journey grows to cover them, or they go — both need
  somebody to be asked first.
- **Splitting `cook-and-correct` in two.** *The dish is made* and *the recipe
  matches what I did* are two end states, which would normally mean two
  workflows. The first is not observable by the product, and an end state nothing
  can observe is not one.
- **Touching what any feature promises.** Retagging only.

## Data

None. No `localStorage`, no `src/`.

## Risks

- **`get-something-to-cook` is large** — eleven feature files, nine of them
  `suggesting/`. That is the shape the old `fill-a-recipe-in` had, and a workflow
  that absorbs everything adjacent is how 0018's problem started. The end state
  is what holds it: *a cookable recipe in front of him*. Anything not on the way
  to that does not belong.
- **`throw-something-out` is the least evidenced thing in the repo** and now says
  so in its own file. That is better than it looking like the other three.
- **Two personas became one in a change about workflows.** It rides here because
  the gate forces it — she was named only by the two workflows this change
  dissolves — but it is the larger of the two edits and it is called out here
  rather than left to be noticed.

## Acceptance checks

1. `npm run verify` → green; 403 tests, no errors, two warnings.
2. `ls specs/workflows/` → four `.feature` files, a README and a template.
3. `npm run trace` → `4 workflows · 1 live of 1 personas · 2 journey(s)`.
4. `grep -rn "nell" specs/ | grep -v changes/` → nothing.
5. Every one of the 35 feature files names a workflow that exists.
