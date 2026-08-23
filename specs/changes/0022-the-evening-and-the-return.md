# Spec 0022: The evening and the return

- **Status:** proposed
- **Issue:** none — direct request

## Who this is for

**Theo**, and it is the first thing in the repo written from his side rather than
inherited from Nell's. Two journeys replace one: the evening that happens most
nights, and the return months later. Nothing on screen changes.

## The job behind the request

Knowing which arc a change is serving. There was one journey, written for a
persona who keeps irreplaceable recipes, and every workflow pointed at it — so a
change could claim to sit "in the arc" without anyone being able to say which
part of anyone's life it touched.

## Why now

The journey layer was two versions stale by its own test: the workflows last
moved in 0021, the journey in 0018, and it described an archivist nobody had
re-read since a second persona arrived.

**The interview, and what it settled.** `refine-journeys` now runs as one, and
four answers decided the shape:

| Asked | Answered |
|---|---|
| Has Theo ever used this app? | No — a chat and nothing else. So both maps are assumption-based. |
| Gap between cooking a dish and cooking it again? | Weeks to months. |
| Last time he wanted something he had made before, what broke? | He never recorded what he changed. |
| Where does the arc start? | An ordinary evening: home from work, decides to cook. |

Then a fifth thing, raised as a challenge and accepted: **the map contained two
scenarios, not one.** "Cooking tonight" and "getting back the version that
worked" have different triggers, different frequencies, and only one of them has
a pain he can feel while it is happening. One actor, one scenario is the rule;
the old map broke it.

## The end value

A change can be argued against the arc it actually serves, and the two arcs
disagree about what matters — which is the point of having both.

**How we would know it worked:** the next spec names one journey rather than
gesturing at the arc, and at least one proposal gets dropped for serving the rare
arc at the frequent one's expense.

## What changes

- **`specs/journeys/getting-tonights-dinner-made.md`** — new, and the primary.
  One evening, five phases, repeated most nights.
- **`specs/journeys/cooking-it-the-same-way-twice.md`** — rewritten. Adoption is
  gone from it; it starts from *a recipe is already in there* and asks whether it
  survives the gap.
- **`specs/journeys/keeping-what-you-cook.md`** — deleted, with its tag dropped
  from all six workflows. It was Nell's arc, written before the workflows were
  re-cut and before Theo existed.
- **`specs/journeys/TEMPLATE.md`** and **`specs/personas/TEMPLATE.md`** — new,
  built from NN/g's journey-map anatomy and the design-persona rules. The journey
  one carries the lens, the phase map with a feeling curve, and opportunities
  with ownership.
- **`.claude/skills/refine-journeys/SKILL.md`** — rewritten as an interview with
  the anatomy as a test, and generic: no product content, no change-file
  citations.
- **`tools/gherkin.mjs`** — one line: `listDocs` skipped only `README.md`, so a
  `TEMPLATE.md` in a tagged folder would have been loaded as a real persona and
  failed the gate.

**The finding both maps share.** With the model inside the app — which 0009
already built — almost everything closes by construction: the recipe is born in
the app, so keeping it costs nothing and nobody decides anything. **What survives
is the correction he makes at the hob**, and journey 1 therefore hands journey 2
a recipe that is already slightly wrong. That handoff looks like success, which
is what makes it worth writing down.

**Rules added or changed:** none. No `.feature` rule and no `@rule:` id moves;
the workflow edits are journey tags.

## What we are not doing

- **Deleting Nell.** She was asked for and she cannot go yet:
  `organise-the-books` and `throw-something-out` name only her, four and two
  features claim them, and both are walked by tests. Removing her leaves two
  workflows with no live persona and fails the gate. The honest fixes are to
  assert that Theo groups his books and throws recipes out — the two things his
  file lists as *unknown* — or to re-cut the workflows, which is the next
  version. She goes there.
- **Re-cutting the workflows.** `correct-a-line` is filed under *maintenance*
  while both journeys now say it is the entire product. That is the next change.
- **Two new warnings, deliberately.** `organise-the-books` and
  `throw-something-out` now name no journey, because the only journey they sat in
  is gone. Under this repo's warning-hygiene norm they have two versions to
  become errors or disappear; the workflow re-cut resolves them.

## Data

None. No `localStorage`, no `src/`, no feature file.

## Risks

- **Both maps are assumed, and one assumption is load-bearing:** that he opens
  the app at all on an evening when the chat is one thumb away. Nothing in the
  arc earns that switch except the corrections, and those do not exist yet. That
  is a statement of what to build first, and also the thing most likely to be
  wrong.
- **Two journeys can drift apart.** They share a persona and a hinge; if a later
  change edits one and not the other, the hinge is where it will show, and
  nothing gates it.
- **The primary journey has no product in it.** Journey 1 describes an evening
  the app barely touches, which is uncomfortable to look at and is exactly why it
  was written.

## Acceptance checks

1. `npm run verify` → green, with three warnings and no errors.
2. `ls specs/journeys/` → `README.md`, `TEMPLATE.md`, and the two journeys.
3. `grep -rn "keeping-what-you-cook" specs/ | grep -v changes/` → nothing.
4. Each journey names one actor and one scenario, and neither names a workflow.
5. Both templates render as templates — placeholders, not content.
