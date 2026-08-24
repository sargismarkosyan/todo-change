@feature:suggesting-ordering @workflow:get-something-to-cook
Feature: What order the proposals sit in

  `placing-a-draft.feature` is about one proposal against the group it is
  joining. This is about several against each other, which is a different
  question the moment two of them want the same place.

  **A place is clamped; the order asked for is not.** Any index past the end of
  the group lands at the end — and on a recipe with nothing under it, which is
  the case this whole feature exists for, that is every index there is. So an
  empty method put every proposal in one place and drew them in whatever order
  the model happened to write them, which is how a Lava cake came back with
  "serve immediately" fifth of seven, before the eggs were folded in. The model
  had the order right; the app threw it away.

  What decides the order within one place is **the position the model asked
  for**. Only a genuine tie falls back to the order they were drafted in, and
  that half is already asserted next door: `placing-a-draft.feature` owns both
  *several at one place* and *no place at all*, and this change leaves them
  reading exactly as they did.

  A method out of order is not untidy, it is wrong: `../../workflows/cook-and-correct.feature`
  says position is part of what a step says. And a draft is read to decide
  whether it is worth taking, so one that cannot be read in order cannot be
  judged.

  Background:
    Given the app is open
    And the AI is on
    And the open book is named "Sweets"
    And the contents reads:
      | Apple pie |
    And I open the recipe "Apple pie"

  @planned
  @rule:proposals-sit-in-the-order-they-asked-for
  Rule: Proposals landing at one place sit in the order they asked for

    Example: a bare recipe, where every place is the same place
      Given a model that drafts:
        | steps | 1  | Heat the oven to 180C     |
        | steps | 10 | Serve it warm             |
        | steps | 2  | Peel and slice the apples |
      When I ask for a draft of "Apple pie"
      Then the proposed method reads:
        | Heat the oven to 180C     |
        | Peel and slice the apples |
        | Serve it warm             |

    Example: past the end of what is there, still in the order asked for
      Given "Apple pie" has the method:
        | Heat the oven to 180C |
        | Bake for 45 minutes   |
      And a model that drafts:
        | steps | 9 | Dust it with sugar |
        | steps | 5 | Let it cool        |
      When I ask for a draft of "Apple pie"
      Then the method reads:
        | Heat the oven to 180C | mine     |
        | Bake for 45 minutes   | mine     |
        | Let it cool           | proposed |
        | Dust it with sugar    | proposed |
