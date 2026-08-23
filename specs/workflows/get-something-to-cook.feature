@workflow:get-something-to-cook @persona:theo @journey:getting-tonights-dinner-made
Feature: Get something to cook

  When I get home with no plan and people to feed within the hour,
  I want a recipe I can start cooking from,
  so the evening does not go on deciding.

  **Ends when** a cookable recipe is in front of me, in the app — a name at the
  top of a book, with what it takes and what to do under it.

  **Done well.** Asked for and answered in one sitting. The model proposes,
  I take the lines I want and leave the rest, and I can say "for six" or "no
  dairy" and take what comes back. Nothing here is a form to fill in: a recipe
  that is only a name is a legitimate thing to leave behind, and filling it in
  later is the same attempt resumed rather than a different one.

  **A book is chosen by being open, never asked for.** A recipe lands where I
  already was. Making a new book is something I do because a recipe turned up
  that did not belong in the open one — not a step in writing one down.

  **Nothing is accepted that I did not accept.** A proposal is a proposal until
  I take it, line by line. Nothing is written down by a model on its own
  authority, because the point of this app is that it holds what I decided.

  **Where it breaks.** A blank page with no way to ask. Being made to name a
  book before I can write a recipe. A draft that arrives all-or-nothing, so
  taking the good half means taking the bad half. Anything that waits.

  Example: writing one down puts it at the top of the contents
    Given the book "Weeknights" is open
    When I write down "Apple cake"
    Then the contents reads:
      | Apple cake |

  Example: a draft is taken a line at a time
    Given the recipe "Apple cake" is open with nothing under it
    When I ask for a draft
    And I take the ingredient "200g plain flour"
    Then "Apple cake" has the ingredients:
      | 200g plain flour |

  Example: what I took is still there when I come back
    Given the book "Weeknights" is open
    When I write down "Apple cake"
    And I come back to the app
    Then the contents reads:
      | Apple cake |
