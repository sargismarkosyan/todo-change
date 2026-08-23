@workflow:cook-and-correct @persona:theo @journey:getting-tonights-dinner-made @journey:cooking-it-the-same-way-twice
Feature: Cook from it and correct it

  When the pan is going and the phone is propped against a jar, and what I am
  doing has stopped matching what the recipe says — less salt, a hotter oven,
  that step belongs before the other one,
  I want the recipe to say what I actually did,
  so the next time starts from this version rather than the first one.

  **Ends when** the recipe on screen says what I just cooked.

  **This is where the product is decided.** A dish I have made four times is
  four rounds away from what I was first handed, and it is the fourth version
  that is worth having. Everything else this app does exists to make this
  possible or to hand the result back later.

  **It happens at the worst possible moment.** Hands full, timer going, one
  thumb. Whatever this costs, it is paid while cooking, which is the moment
  there is least attention to spend. A correction that has to wait until
  afterwards is a correction that does not happen.

  **A line moves within its group and nowhere else.** An ingredient does not
  become a step by being dragged far enough. Position is part of what a step
  says, so a method in the wrong order is wrong the way a wrong quantity is
  wrong — this is a correctness fix, not tidying.

  **Where it breaks.** A page that reflows around the thing being moved. A fix
  available only to one kind of hand — see *reachable by every hand*. Text I
  cannot read at arm's length in a bright kitchen. Losing my place because I
  asked something else.

  Example: a step dictated out of order is put first
    Given "Apple cake" has the method:
      | Cream the butter and sugar |
      | Heat the oven to 180C      |
    When I open the recipe "Apple cake"
    And I move the step "Heat the oven to 180C" up
    Then "Apple cake" has the method:
      | Heat the oven to 180C      |
      | Cream the butter and sugar |

  Example: a line stays in its own group
    Given "Apple cake" has the ingredients:
      | 200g plain flour |
      | 3 apples         |
    When I open the recipe "Apple cake"
    And I move the ingredient "3 apples" down
    Then "Apple cake" has the ingredients:
      | 200g plain flour |
      | 3 apples         |

  Example: the correction survives being closed
    Given "Apple cake" has the method:
      | Cream the butter and sugar |
      | Heat the oven to 180C      |
    When I open the recipe "Apple cake"
    And I move the step "Heat the oven to 180C" up
    And I come back to the app
    And I open the recipe "Apple cake"
    Then "Apple cake" has the method:
      | Heat the oven to 180C      |
      | Cream the butter and sugar |
