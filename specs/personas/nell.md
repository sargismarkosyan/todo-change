@persona:nell

# Nell — cooking the same good thing twice

Every spec in this repo is answerable to one question: *does this help him?*
If the answer takes a paragraph to construct, the answer is no.

**What kind of persona this is.** A **lightweight** one: no user research and no
interviews with cooks. One interview with the person who tests this repo, written
up by an agent, in [0021](../changes/0021-the-same-dinner-twice.md). Every line
below was said out loud or decided in a change spec. Nothing here is a research
finding and none of it may be cited as one.

## The job, and the one underneath it

**The job.** Cook something as good as it came out last time, without having to
remember what he changed to get it there.

**Underneath it.** *He does not especially want to cook.* He wants to eat well
and make few mistakes, and following a recipe is how he gets a predictable
result out of an evening he would rather spend on something else. He is not
browsing for pleasure and he is not building a collection. Every workflow in this
product is downstream of one thing: landing the same dinner twice.

## What he does

Asks a model for a recipe — web search, a chat assistant — and cooks from it on
his phone, standing at the hob. He maintains nothing: no folder, no notes app, no
system. The chat is his archive by default, and it is a bad one.

Cooks for two to six people, most often his family. When the number changes he
asks the model to adjust the quantities. When somebody eating cannot have dairy —
a relative, not him — he asks the model to adapt it. He does not do that
arithmetic and does not want to.

Changes the recipe nearly every time he cooks it: less salt, hotter oven, the
step that was in the wrong order. **This is the loop the product exists to
serve.** It is not tidying and it is not correction — it is how a recipe becomes
good. Occasionally a change makes it worse and he wants what he had before.

## What good looks like to him

Opening the recipe he cooked last month and finding *his* version: the quantities
he settled on, the corrections he made standing right there, in the order he
does them. It comes out the way it did last time. The one thing he changes
tonight is still there in March.

## What annoys him

Asking again and getting a different recipe. Scrolling a chat looking for the one
that worked. Retyping something he already wrote down. Being asked, by a thing
that is supposed to be a recipe, whether he has *finished* a cake.

## His real alternative

**Asking the model again.** It is free, it is instant, and it hands back a
slightly different recipe every time — which is the exact thing he is trying to
stop. The other half of it is scrolling chat history for the version that worked,
and that is where the friction actually is.

So the bar is: **faster than asking again, and the same answer every time.**
Paper was never the competition.

## What he will never do

Tick a recipe off. Rate one, time one, log what he ate, or fill in a nutrition
panel. Photograph the food. Read a settings screen. If a feature only pays off
for someone who does these things, it is not for Nell.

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
- **Serving maths and nutrition, *in the app*.** No calories, no macros, no
  scaling arithmetic, no unit conversion — not because he never scales, he scales
  most times he cooks, but because he asks a model and accepts what comes back.
  An ingredient stays a line of text.
- **Fetching a recipe from a URL.** A recipe arrives as lines he accepts one at a
  time; there is no backend to fetch with, and what that protects is *provenance*
  — the book holds what he decided goes in it.
- **A second device.** One phone, one browser. He does not write on a computer
  and read on the phone: the phone is where the model already is and where he
  stands while cooking. Sync is a different product.

A request that only makes sense for one of these is not a small feature. It is a
different persona, and it needs to be argued for as such.
