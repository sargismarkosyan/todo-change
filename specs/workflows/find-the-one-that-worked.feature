@workflow:find-the-one-that-worked @persona:theo @journey:cooking-it-the-same-way-twice
Feature: Find the one that worked

  When I want to make the thing that came out well — not another answer to the
  same question, that one — and it was weeks ago,
  I want my version of it open in front of me,
  so I can start cooking instead of asking again.

  **Ends when** the recipe is open.

  **Asking again is what this competes with.** It is free, instant, and hands
  back something slightly different every time. Anything here that is slower
  than asking, or that returns something I have to check, loses to it.

  **Three ways in, depending on how much I already know.** Nothing in mind: the
  home, which reaches into a book I have not opened since March. A book in mind:
  its contents, read down in one pass. A name in mind but not a book: the
  search, which is the one thing that reaches past the open book.

  **Books exist for this and for nothing else.** Their names, their colours and
  what tells them apart are all recall aids — they earn their place here or they
  do not earn it at all.

  **Where it breaks.** Every recipe on screen at once, so there is nothing to
  read down. A book that rearranges itself, so what was second is now fifth.
  Opening onto whatever was left open a fortnight ago instead of onto the
  contents. Having to open every book to find one thing.

  Example: a recipe is found by part of its name
    Given the book "Weeknights" holds "Apple cake"
    When I search for "apple"
    Then the picks read:
      | Apple cake |

  Example: opening a pick lands in its book with it open
    Given the book "Weeknights" holds "Apple cake"
    When I search for "apple"
    And I open the pick "Apple cake"
    Then the open book is "Weeknights"
    And the recipe "Apple cake" is open

  Example: the shelf reads the same after coming back
    Given the books are:
      | Weeknights |
      | Sweets     |
    When I come back to the app
    Then the books are:
      | Weeknights |
      | Sweets     |
