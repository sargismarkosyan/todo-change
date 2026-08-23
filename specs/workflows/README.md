# Workflows

**A workflow is a bounded attempt to achieve something.** It has a trigger, some
steps, and an end state you can stand at and say "done". That is the whole
definition, and everything in this folder is held against it.

It is deliberately narrower than two words it gets confused with:

| | Spans | Carries | Here |
|---|---|---|---|
| **workflow** | one sitting | a trigger and an end state | `*.feature`, in this folder — **asserted** |
| **journey** | months, and the gaps between | the arc, and the seams between workflows | [`../journeys/`](../journeys/README.md) — prose, never asserted |
| **job** | the whole reason for using the app | why bother at all | one line inside each workflow, and in [`../personas/theo.md`](../personas/theo.md) |

"Workflow" is kept over "user flow" because the latter conventionally means a
diagram of screens, and [`../README.md`](../README.md) already bans specs that
know the UI has parts.

## The four

| Workflow | Trigger | Ends when |
|---|---|---|
| [`get-something-to-cook`](get-something-to-cook.feature) | home with no plan and people to feed | a cookable recipe is in front of him, in the app |
| [`cook-and-correct`](cook-and-correct.feature) | the pan is going and what he is doing has stopped matching what it says | the recipe says what he just cooked |
| [`find-the-one-that-worked`](find-the-one-that-worked.feature) | he wants the dish that came out well, weeks later | the recipe is open |
| [`throw-something-out`](throw-something-out.feature) | it turned out badly; a book was a bad idea | it is gone |

They are cut from the two journeys rather than from the feature folders — the
first three are phases of an arc somebody described, which is why none of them
is named after a part of the app. The fourth is the exception and says so in its
own file: no journey reaches the moment somebody throws something out.

No numbers on the filenames. `01-`, `02-` would imply a sequence, and these are
independent attempts fired by different triggers.

## Reading this as a map

**Correcting at the hob is where the value is.** Both journeys land on the same
finding: a dish made four times is four rounds from what the model first handed
over, and it is the fourth version that is worth having. Everything else exists
to make that possible — `get-something-to-cook` produces the thing to correct,
`find-the-one-that-worked` hands the result back weeks later.

Most good changes make one of those two shorter. **Most bad ones add a step to
getting something to cook in order to serve something that happens once a
year.** If a change makes `get-something-to-cook` longer, what it buys had better
arrive in one of the other two, and the spec had better say so.

This paragraph is evaluative and the [journeys](../journeys/README.md) are
descriptive. They are not the same document and must not collapse into each
other: a journey says what happens and in what order, this says which of it
matters.

## What is *not* a workflow

**Things that must always be true.** *Cook from it* and *Return* were on the old list of five and
neither is a bounded attempt: their steps were literally *"Look at it. Keep
looking at it."* and *"Open the app. Look."* A property with no trigger and no
end state cannot be walked, so it cannot be a workflow — and a bucket nothing
can be walked in fills up with strays, which is exactly what happened.

They are now prose in [`../spec.md`](../spec.md) under *What it must always be*,
asserted **inside** every workflow above rather than in a folder of their own. Every workflow's last example comes back to the
app and finds it exactly as left; that is `survives-return` asserted six times
instead of once.

**Journeys.** The gap between `name-a-recipe` and `fill-a-recipe-in` — a book of
names with nothing under them — is not a defect in either one. It lives in
[`../journeys/keeping-what-you-cook.md`](../journeys/keeping-what-you-cook.md),
because no workflow file can hold a seam between two workflows.

## The gates

`npm run trace` enforces, and the direction matters as much as the check:

| Check | Level |
|---|---|
| every feature names ≥1 live `@workflow:` | error |
| every workflow is claimed by ≥1 feature | error |
| every workflow names ≥1 live `@persona:` | error |
| every persona is named by ≥1 workflow, or is `@retired` | error |
| every workflow is walked by ≥1 end-to-end test | error |
| a journey naming a workflow that does not exist | error |
| a workflow naming no journey | warning |

The old `Specs.` lists this replaces were hand-maintained, and by version 0017
nine of thirty-five feature files were claimed by nobody while workflow 2 had
absorbed eleven. Nothing reported it because nothing read the lists. See
[change 0018](../changes/0018-what-it-serves.md).
