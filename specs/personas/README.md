# Personas

One file per persona, one `@persona:<id>` tag at the top of each. A persona is
*who the product is for*, and nothing else in `specs/` is allowed to invent one.

| File | Tag | |
|---|---|---|
| [nell.md](nell.md) | `@persona:nell` | Who this app was built for: the recipes are hers and some exist nowhere else. |
| [theo.md](theo.md) | `@persona:theo` | Added in 0021. Gets his recipes from a model and cannot find the good version again. |

**Two personas is a cost, not a feature.** Every change spec must now say which
of them it serves, and a change that serves one at the other's expense has to
argue for that out loud. They overlap in what they do and diverge in why: Nell
is keeping something irreplaceable, Theo is trying to land the same result
twice. Where the six workflows sit between them is
[`../workflows/README.md`](../workflows/README.md)'s question, not this file's.

**The gate runs both ways.** Every workflow in
[`../workflows/`](../workflows/README.md) must name at least one live persona,
and every persona must be named by at least one workflow — or carry `@retired`.
So a persona cannot be written that nobody does anything as, and a workflow
cannot be written for nobody. `npm run trace` fails on either.

Splitting the old single `persona.md` into a folder is what makes the second
half of that possible: a tag needs a file to sit on.

**`@retired` is not a shelf.** It marks a persona no workflow names *yet* — a
transition that lasts a version, not a place to keep somebody. A persona the
product has stopped being for is deleted, and
[change 0019](../changes/0019-git-remembers.md) says why: git is the record of
what was dropped, and a file left in the tree to be ignored gets read as current
by everyone who was not there when it was shelved.

## The other person in the room

The human testing this repo is **not** Nell, and has no file here on purpose —
they are not who the product is for, so a `@persona:` tag would let a workflow
be written for them.

They are stress-testing the app deliberately: pasting odd input, opening
devtools, corrupting `localStorage`, trying things Nell never would.

Both matter, differently. What the tester *finds* is real: a crash is a crash.
What the tester *wants* has to be checked against Nell before it becomes a spec.
That check is the [`refine-spec`](../setup/skills.md) skill's first job.
