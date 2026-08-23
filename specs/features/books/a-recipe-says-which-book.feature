@feature:books-a-recipe-says-which-book @workflow:find-the-one-that-worked
Feature: A recipe away from its book says which one it is in

  Three lists show recipes from every book at once — the favourites, the picks
  and the results — and they are one row drawn three times. Each names the book
  its recipe is in, at the right-hand edge, because a recipe read off a screen
  with no book behind it is a recipe nobody can place.

  Until now that name was the whole answer: words, in the red every name is
  written in. **So the colour a book is bound in is absent from the one screen
  every book is on at once** — which is the screen where telling them apart is
  worth the most, and the first screen since 0015 that does not speak the
  language 0015 taught.

  The ribbon end comes to the front door: the same small mark the book menu has
  worn since 0015, at the same outside edge, saying the same thing. Beside the
  name and never instead of it — and never *on* the name. Nothing in this app is
  read in a book's colour, which is what keeps the mark cheap and the six
  checked once rather than per surface.

  Background:
    Given the app is open
    And the books are:
      | Sweets |
      | Dinner |
    And the open book is named "Sweets"
    And the book "Sweets" holds:
      | Apple cake    |
      | Lemon drizzle |
    And the book "Dinner" holds:
      | Roast chicken |
      | Lemon chicken |

  @rule:every-recipe-naming-its-book-wears-its-colour @planned
  Rule: Wherever a recipe names the book it is in, that book's colour is beside the name

    Example: the front door, with two books coloured
      Given I colour the open book "green"
      And I open the book "Dinner"
      And I colour the open book "plum"
      And "Apple cake" is a favourite
      And "Roast chicken" is a favourite
      When the app is opened at the home
      Then the favourites read:
        | Apple cake    | Sweets | green |
        | Roast chicken | Dinner | plum  |

    Example: the picks wear them too
      Given I colour the open book "green"
      When the app is opened at the home
      Then every pick names the book it is in
      And every pick wears that book's colour

    Example: a search reaching into both books
      Given I colour the open book "green"
      And I open the book "Dinner"
      And I colour the open book "blue"
      When I search for "lemon"
      Then the results read:
        | Lemon drizzle | Sweets | green |
        | Lemon chicken | Dinner | blue  |

    Example: a book nobody has coloured wears the red it always has
      Given "Roast chicken" is a favourite
      When the app is opened at the home
      Then the favourites read:
        | Roast chicken | Dinner | red |

    Example: the colour is the mark, never the word
      Given I colour the open book "plum"
      And "Apple cake" is a favourite
      When the app is opened at the home
      Then the favourite "Apple cake" is marked "plum"
      And the book name "Sweets" is written in the default red
