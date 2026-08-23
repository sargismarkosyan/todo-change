# Project skills

Five **process** skills live in `.claude/skills/`. They are the parts of the loop
that happen before any code is written: turning a report into issues, turning a
request into a spec, and — one skill per folder — correcting the map that spec is
written against. A repository may carry other skills of its own; these five are
the ones the process depends on.

| Skill | Owns | Fires on |
|---|---|---|
| [`feedback`](#feedback) | GitHub issues | the human reports something from using the app |
| [`refine-spec`](#refine-spec) | `specs/features/`, `specs/changes/` | a request to build, change or fix something |
| [`refine-workflows`](#refine-workflows) | `specs/workflows/` | the list of attempts no longer matches what is attempted |
| [`refine-journeys`](#refine-journeys) | `specs/journeys/` | the arc has fallen behind the workflows under it |
| [`refine-personas`](#refine-personas) | `specs/personas/` | who this is for, or is not for, changes |

The last three are separate because the layers are separate decisions, not
because the work is unrelated — the gates bind them tightly enough that one edit
routinely hands work to the next. **Each hand-off is its own change**, in its own
version, and the ordering is forced by the gate: whichever edit would leave
`npm run trace` red lands second.

All five are invocable as `/<name>` and all five fire on their own when the
conversation matches. **None of them writes application code.** That is
deliberate — the moment a skill can both decide what to build and build it, the
approval step in [process.md](process.md) stops existing.

A fresh session picks skills up automatically. If one of them is not offered, the
session started before the file existed — restart it.

---

## `refine-spec`

`.claude/skills/refine-spec/SKILL.md`

**Fires when** someone asks for the app to be built, changed, added to, fixed, or
improved. Including — especially — small-sounding asks: "just add a button", "can
it also…". Also when picking up a GitHub issue.

**The premise.** A request is not a spec. Someone hands over a *solution* — "add
a search box" — with the *job* buried underneath — "I know the recipe is in
here somewhere and reading down four books to find it is slow enough that I go
back to the drawer." The proposed solution is one answer to that job, and often
not the best one.

**What it does.**

1. **Reads the fixed points first** — `personas/`, `workflows/`, `journeys/`,
   `spec.md`, the existing features, the issue.
2. **Finds the job.** The literal ask, the job stated without naming any
   solution, the trigger moment, and what the person does today instead. If the
   job cannot be written without naming a UI element, it has not been found yet.
3. **Places it on the map.** Which persona, which workflow step, does it make
   writing a recipe down or browsing shorter or longer, does it collide with a
   product boundary.
4. **Works out the end value** — and how we would know it worked. Something
   observable: a workflow that got shorter, a mistake that stopped happening. If
   that cannot be named, the change is decoration and it says so.
5. **Asks only what changes the spec.** One batched round, three or four
   questions, each with a recommendation. Not an interview.
6. **Shrinks it** to the smallest version that delivers the value, and records
   the dropped alternatives so they are not relitigated later.
7. **Writes** the Gherkin rules (`@planned`) and the numbered change spec, checks
   `npm run trace`, and commits the spec on its own.
8. **Confirms a `specs/workflows/` or `specs/personas/` edit on its own**, before
   anything else is approved. Those two say what the product is and who it is
   for; an edit to either rides inside a spec about something else, where one
   "approved" would silently cover both. The diff is shown by itself with one
   line on what it changes about who this is for or what they do, and the spec's
   own approval is asked for only after. If the reader reviews one thing in a
   round, it is this.
9. **Hands back a link, not a summary.** Clickable `path:line` references to the
   spec and the feature files, above them only what the file cannot say — the
   job found, what was assumed, what was dropped. Approval is asked for in one
   plain line, never as a multiple-choice question: the spec is there to be
   read, and restating it in option text just gives two versions to reconcile.
   Then it stops.

**What it never does.** Touch `src/`. Implement anything. Remove a `@planned`
tag — that happens in the implementing change.

**The enforcement is structural.** `specs/changes/TEMPLATE.md` opens with *who
this is for*, *the job behind the request*, *why now*, and *the end value*,
before it reaches what changes. A change spec that cannot fill those in is a
solution in search of a problem.

---

## `refine-workflows`

`.claude/skills/refine-workflows/SKILL.md`

**Fires when** the workflow list no longer matches what anyone attempts: a
workflow that is really two, one that is really not a workflow at all, one nothing
implements or nothing walks, one to add, split, retire or re-cut.

**The premise.** `refine-spec` places a change *on* the map — which persona,
which workflow, which step. That only works while the list is true. Version 0018
is the evidence: nine of thirty-five feature files were claimed by nobody and one
workflow had absorbed eleven, because the list had been maintained as a side
effect of specs about other things for fourteen versions. Nothing was lying; the
list had simply stopped being edited on purpose.

**What it does.** Runs as an **interview** about one occasion, not the usual
case: *what set it off* (a trigger is a situation, never a decision to use the
app — *"when I wanted to use it"* is circular), *how did you know you were
finished* (no answer means no end state, and nothing to walk), *what did you do
when it went wrong*, and *how long did that take before you would have given up*.
It never asks what steps somebody would like — that is design, and the answer
comes back as the product described to itself.

Then it holds the file to the definition: no trigger and no end state means it is
not a workflow but something that must always be true; two end states means two
workflows; a category is not an attempt; eleven features under one id means two
sharing it. One path, not a branch — several entry points converging on one end
state is one workflow, but an "or else" in the examples means the attempt was cut
too coarsely.

It writes the narrative as a **job story** — *When `<situation>`, I want
`<motivation>`, so `<outcome>`* — because the role-first form starts from who
somebody is and assumes that explains the motivation. And it writes the examples
**declaratively**: no clicks, no element names, one behaviour each, named for
what they prove, using the product's own vocabulary, covering a failure rather
than only the ordinary case, and ending with the return.

`specs/workflows/TEMPLATE.feature` carries that shape with the rules inline.

**What it refuses.** A workflow invented to give an orphan feature a home. The
gate says every feature must name a workflow, so when one serves nothing the
cheapest fix is a new workflow shaped exactly like it — the gate satisfied and
the product lied to. The tell is order of arrival: the feature existed before the
attempt did.

**What it never does.** Touch `src/` or `tests/`. Rewrite what a feature
promises — retagging one with what it serves is workflow work; changing its
contract is not. Rename a workflow id in place: `tests/workflows/` names those
ids and is not the skill's to move, so the new id lands `@planned` and the
implementing change carries the rename across.

---

## `refine-journeys`

`.claude/skills/refine-journeys/SKILL.md`

**Fires when** a journey has gone stale since the workflows under it moved, when
a seam belongs to no workflow and nothing holds it, when one is needed for a
persona who has none, or when a journey has drifted into being a longer
`workflows/README.md`.

**The premise.** This is the one living layer nothing asserts, so it rots
quietly: the workflows move, every gate stays green, and the prose goes on
describing a product that changed two versions ago. Nothing reports that — it is
a git question rather than a file question, and until it is a check it is this
skill's job, done by hand.

**What it does.** Runs as an **interview**, and the questions are different from
the persona skill's: *walk me through the last time* rather than *what do you
usually do*, because a hypothetical returns a guess dressed as a fact. It asks
about the gaps rather than the sittings — the workflows already have the sittings
— how long those gaps were, where the person nearly stopped, and what they had
expected. It never asks anyone to name the phases; that synthesis is the skill's,
and handing it over returns someone's mental model of the product instead of
their experience of it.

Then it holds the file to the **anatomy**: one actor and one scenario (two
personas means two journeys), phases in time order (if they can be reordered, it
is a category list), what the person does *and thinks and feels* at each (actions
alone are a flow chart), and an ending in **seams** rather than description — the
gap, the nearest attempt to it, and whether anything owns it at all. A seam
nobody owns is the most valuable sentence in the layer.

It keeps the layer in its own costume: a checkable sentence belongs in a
workflow, a ranking belongs in the evaluative README, generic human behaviour
independent of the product is an experience map, and backstage process is a
service blueprint. Then it says when the journey was last true.

**What it refuses.** A journey where every phase goes well — that is a
future-state map wearing the costume of what happens, and the seams are precisely
the parts that do not go well. Future-state is legitimate and must announce
itself in its first line.

The rules are sourced at the foot of the skill: NN/g's journey-mapping zones and
mapping-methods cheat sheet, and Kalbach's *Mapping Experiences*.

**What it never does.** Write Gherkin. Invent a gate for prose — the folder is
unasserted on purpose, and the only norm it enforces is the repo-wide one it
owns: **a warning that survives two versions either becomes an error or gets
deleted.**

---

## `refine-personas`

`.claude/skills/refine-personas/SKILL.md`

**Fires when** a persona needs adding, amending or retiring, when a boundary —
*not for someone who…* — is what a change actually turns on, when a persona is
named by no workflow, or when the human testing the repo is being mistaken for
the person it is built for.

**The premise.** This is the highest-leverage file in the repository and the one
edited most casually. Every workflow is written for somebody in this folder and
every feature is downstream of a workflow, so a sentence added to a boundary lets
a whole class of features in or out.

**What it does.** Runs as an **interview** first: nobody in this repo has met
Theo, so every fact comes from the human and a fact nobody gave is one that was
invented. It asks in rounds of three or four, each question carrying a
recommendation and one line on what a different answer would change; it asks
about behaviour rather than preference, chases the answers that collide with a
documented boundary before the ones that confirm it, and plays its reading back
in a paragraph before writing anything. The transcript stays in the change spec —
the persona file holds only what was concluded. With nothing new said, it runs as
an audit instead: what the file claims, what is true, who is citing it, and
whether that is drift or a decision. Either way it asks whether the boundary is
still where it was drawn. Then holds the
file to the design-persona rules line by line: behaviour rather than biography,
end and experience goals rather than life goals, no demographic doing
argumentative work, and the persona's *type* declared out loud — Theo is a
lightweight persona built from one tester's reports and no research, which is
legitimate until somebody reads it as researched. It also keeps the layers
apart: the person lives here, what they attempt lives in `specs/workflows/`, the
job behind one request is `refine-spec`'s, and the simulation schema that gives a
model a birthday and a Big Five score is a different artifact entirely. The rules
are sourced at the foot of the skill — Goodwin, NN/g, Indi Young. Deletes a persona the product has stopped being
for, rather than shelving them where they get read as current — `@retired` marks
a transition, not a resting place. Handles the gate that runs both ways, which means its two edits land in
the workflows folder: adding a persona needs a workflow to name them, retiring
one orphans every workflow that does — either way the workflow change goes first,
on its own.

**What it refuses.** A persona written to make a wanted feature legal. The tell
is order of arrival — the feature existed before the person did. Related: the
human testing this repo has no file here on purpose, because a `@persona:` tag
would let a workflow be written for them. What they *find* is real; what they
*want* is checked against the persona first.

---

## `feedback`

`.claude/skills/feedback/SKILL.md`

**Fires when** the human reports something from having actually used the app — a
bug, something confusing, something missing, an "I wish it did X", or a
screenshot with a complaint attached.

**The premise.** The human is the only person who uses this app. Nothing they
noticed should be lost between their chat message and the tracker.

**What it does.**

1. **Takes the report apart.** One message is rarely one issue. It captures the
   stated complaint *and* the implicit: the expectation behind it, friction
   mentioned in passing, emotional signal ("that's weird" means the app broke a
   mental model), and what they were actually trying to accomplish. Then splits
   it — one issue = one change someone could spec.
2. **Handles screenshots.** Given a file path, it copies the image into
   `docs/feedback/`, pushes it, and embeds the raw URL — a file that gets removed
   again when the issue closes. Images pasted straight into chat can be seen but
   not written to disk, so those get described precisely in the issue instead,
   with a note saying no file was attached. Either way the description is written
   down, because it outlives the image.
3. **Investigates before filing.** Finds the responsible file and line, finds the
   spec that introduced the behaviour, and decides whether the app *violates* its
   spec or *faithfully implements a bad one* — those lead to different fixes.
   Reproduces where it can and records the actual `localStorage` value, which is
   very often the answer.
4. **Checks for duplicates**, then files with `gh issue create`.
5. **Reports back** the URLs, and says so when the cause turned out to be
   different from what the reporter assumed.

**What it never does.** Fix anything. A fix without a spec breaks the process.

**Remember who is reporting.** The human testing this repo is not the persona —
see [`../personas/README.md`](../personas/README.md), which gives them a
paragraph and deliberately no `@persona:` tag. What they *find* is real: a crash is a
crash. What they *want* has to be checked against Theo before it becomes a spec.

---

## Adding a skill

`.claude/skills/<name>/SKILL.md`, with YAML frontmatter carrying `name` and a
`description` that says plainly when it should fire — the description is the only
thing a fresh session reads when deciding whether to load it.

Write the body as instructions to the agent that will run it, not as
documentation about it. Say what to do, in what order, and what never to do.
