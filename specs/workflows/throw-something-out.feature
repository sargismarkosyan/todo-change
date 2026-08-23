@workflow:throw-something-out @persona:theo
Feature: Throw something out

  When a recipe turned out badly and I will not make it again, or a book was a
  bad idea,
  I want it gone,
  so what is left is what I actually cook.

  **Ends when** it is gone, and what was around it is untouched.

  **No journey covers this.** Both arcs describe getting a recipe, cooking from
  it, and getting back to it; neither has ever reached the moment somebody
  decides a dish is not worth keeping. That is a gap in what has been asked, not
  a decision that this attempt does not exist — it is here because the product
  does it, and the honest options are that a journey grows to cover it or these
  features go. Until one of those happens, this file is the least evidenced
  thing in the folder.

  **Deleting a book takes its recipes with it.** A book is the unit somebody
  chose; rehoming its contents quietly would put things where nobody asked for
  them.

  **Where it breaks.** Losing more than was asked for. A confirmation dialog in
  front of something this small and this rare.

  Example: a recipe is thrown out
    Given the book "Weeknights" holds:
      | Apple cake |
      | Fish pie   |
    When I throw out "Apple cake"
    Then the contents reads:
      | Fish pie |

  Example: a book goes with what is in it
    Given the book "Sweets" holds "Apple cake"
    When I throw out the book "Sweets"
    Then the books do not include "Sweets"

  Example: what is left survives being closed
    Given the book "Weeknights" holds:
      | Apple cake |
      | Fish pie   |
    When I throw out "Apple cake"
    And I come back to the app
    Then the contents reads:
      | Fish pie |
