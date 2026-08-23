# Spec 0021: A second person

- **Status:** proposed
- **Issue:** none — direct request

## Who this is for

**Theo, who is new, and who does not replace Nell.** Both are live personas from
this change on. Nell keeps recipes that exist nowhere else; Theo gets his from a
model and cannot find the good version again. They attempt four of the same six
workflows for different reasons.

The second persona is the expensive half of this change, and it is deliberate:
every change spec from here must say which of them it serves.

## The job behind the request

Nobody in this repo had ever met the person it is built for. The persona was
written forward from the product — a recipe book implies somebody with recipes to
keep — and the tester who does exist had never been asked about the person he
actually had in mind.

## Why now

`refine-personas` became an interview this week, and the first thing it did was
ask. What came back was not the person in `nell.md`.

**The interview, in full.** It lives here because the persona file holds
conclusions and this holds evidence.

| Asked | Answered |
|---|---|
| Who is he? | A guy. Likes to eat well; cooking is not his duty. Checks recipes to make fewer mistakes and get consistent results. Corrects them every time to improve them further. Cooks for himself and family, 2–6. No allergies; a relative is lactose intolerant. |
| Where do the recipes come from? | Tech-savvy: web search and ChatGPT. **Invests nothing in maintaining them** — relies on chat history and the assistant's context. |
| What is he reading from while cooking? | **Phone or tablet, in the kitchen.** |
| What changes when he cooks for 2 rather than 6? | **He asks the model to adjust the recipe.** |
| What does he do today to cook something again? | **Asks again, and takes whatever comes back.** |
| When the lactose-intolerant relative eats? | **Asks the model to adapt it.** — ⚠️ **leading question.** All that had been said was *"his relative once do have some, like lactose intolerance"*. That the relative eats his cooking was assumed by the question, not stated; the answer confirms the mechanism and smuggles the premise in behind it. |
| When a correction turns out badly? | Sometimes dislikes the newer version and wants to roll back. *(Behaviour; the mechanism is not a persona question.)* |

An earlier draft of this change rewrote `nell.md` into him and was withdrawn.
Nell stays exactly as version 0020 left her.

## The end value

The repo can now tell the difference between a feature for somebody protecting
irreplaceable recipes and a feature for somebody chasing a repeatable result —
and it has to say which, every time.

**How we would know it worked:** the next spec that would have said *"for Nell"*
by reflex has to stop and pick, and at least one of them ends up arguing for
Theo against Nell rather than for both.

## What changes

- **`specs/personas/theo.md`** — new, written from the interview and from
  nothing else. It holds a problem, habits and
  wants, and **no requirements** — a line saying what the product must or must
  not do is a requirement in a persona's voice, and `spec.md` already carries
  every one of them. It ends with what the file does not know, so the gaps stay
  visible instead of being filled in by imagination.
- **`specs/personas/README.md`** — the second row, and one paragraph on what two
  personas cost.
- **Four workflow files** gain `@persona:theo` beside `@persona:nell`:
  `name-a-recipe`, `fill-a-recipe-in`, `find-a-recipe`, `correct-a-line`. Not
  `organise-the-books` — he has declined to maintain a filing system once
  already — and not `throw-something-out`, which the interview never reached.
- **`.claude/skills/refine-personas/SKILL.md`** — the skill becomes an interview:
  ask in rounds with a recommendation attached, ask about behaviour rather than
  preference, chase the collisions first, play the reading back before writing,
  and never ask a question about mechanism. This change is what it produced.

**The findings that matter about Theo:**

1. **His competitor is a chat, not a drawer.** *"Asks again and takes whatever
   comes back"* means his pain is **inconsistency**, not retrieval and not loss.
   The bar is *faster than asking again, and the same answer every time*.
2. **Improving the recipe is his whole loop.** He edits it as he cooks, every
   time. `correct-a-line` is filed under maintenance in `workflows/README.md`;
   for Theo it is the point. That collision is real and is not resolved here.
3. **Who is at the table changes the recipe.** Two to six people, and he asks
   the model rather than scaling it himself — so the adjusted version is lost
   exactly like the original. Whether a dairy-free version belongs in that
   sentence is **not established**: see the leading question in the transcript,
   and the open item at the foot of his file. It is worth chasing, because *the
   same dish, cooked differently* would be a real shape in this product rather
   than a feature request — but it has to be asked, not assumed.
4. **He is on a phone.** He writes and reads in the same place, so *one machine,
   one browser* and the no-backend constraint survive untouched — the machine is
   a phone. Everything this repo has designed for a pointer is now serving one of
   two people.

**Rules added or changed:** none. No `.feature` rule and no `@rule:` id moves;
the four workflow edits are tags, not content.

## What we are not doing

- **Touching `nell.md`.** She stands as 0020 left her, including the archival
  claim `spec.md` cites.
- **Re-cutting the workflows.** Four of them now serve two people with different
  centres of gravity, and `workflows/README.md`'s map paragraph — *"naming a
  recipe and finding one are where the value is"* — was written about Nell. That
  is `refine-workflows` and the next version.
- **A journey for Theo.** `keeping-what-you-cook` is Nell's arc and says so. His
  is a different shape and `refine-journeys` owns it; the gate only warns.
- **Deciding which persona wins.** Where they conflict, the product currently
  serves Nell by default because everything shipped was argued for her. Naming
  that is enough for one version.
- **Which model.** Theo uses ChatGPT; the app uses the browser's own model from
  0009. Whether those make the same promise is a real question and not this
  file's.

## Data

None. No `localStorage` shape, no `src/`, no feature file.

## Risks

- **Two personas usually means neither is served.** The mitigation is that they
  overlap heavily in behaviour and differ in motive, so most features serve both
  — and where they do not, the change spec has to say so. If a version arrives
  that cannot name which one it is for, this change was a mistake and one of them
  should go.
- **Theo is one interview, secondhand.** The tester described somebody he knows,
  not himself and not a cook who was asked directly. That is better than a
  persona written forward from the product and short of research; the file says
  so in one line at the top — a paragraph of provenance would be scenery, and
  the change spec is where provenance belongs — and the open questions are
  listed at its foot.
- **The phone finding is expensive.** Nothing about constraints breaks, and a
  great deal about interaction does. It is not acted on here.

## Acceptance checks

1. `npm run verify` → green.
2. `ls specs/personas/` → `README.md`, `nell.md`, `theo.md`.
3. `git diff` on `specs/personas/nell.md` → empty. She is untouched.
4. `head -1 specs/workflows/*.feature` → four carry `@persona:theo`,
   `organise-the-books` and `throw-something-out` do not.
5. `theo.md` ends with what the file does not know, and the interview
   transcript is in this file rather than in his.
6. No line in `theo.md` says what the product must or must not do.
