@feature:suggesting-marking-up @workflow:get-something-to-cook
Feature: The model marking up what is already written

  Until now a draft could only add. Told "never repeat a line that is already
  there", all the model could do with a line it disagreed with was write a
  second one beside it — which is how one recipe came back proposing a quarter
  cup of granulated sugar and a half cup of it.

  So a proposal is no longer always a new line. It is a **proposed change**, in
  three kinds: add a line, change one, take one out.

  **Every kind is still taken one press at a time** — the guarantee the whole
  folder rests on, worth more here than before: a proposal that deletes a line
  Theo typed is the sharpest thing this app has drawn, and there is no undo.

  A change is drawn as what it is — the line struck through, the new text
  beneath — so a change and a removal share one vocabulary and one press. Where
  an added proposal sits is `placing-a-draft.feature`; taking the lot at once is
  `taking-a-draft.feature`. Nothing here asserts what a model says; see
  `spec.md`.

  Background:
    Given the app is open
    And the AI is on
    And the open book is named "Sweets"
    And the contents reads:
      | Apple pie |
    And I open the recipe "Apple pie"
    And "Apple pie" has the ingredients:
      | 200g plain flour |
      | 3 apples         |

  @planned
  @rule:draft-can-change-a-line
  Rule: A proposal can change a line already written, and writes nothing until it is taken

    Example: the amount was wrong
      Given a model that drafts:
        | ingredients | change | 0 | 300g plain flour |
      When I ask for a draft of "Apple pie"
      Then the ingredients read:
        | 200g plain flour | going    |
        | 300g plain flour | becoming |
        | 3 apples         | mine     |
      And "Apple pie" shows the ingredients:
        | 200g plain flour |
        | 3 apples         |

    Example: taking it puts the new text where the old one was
      Given a model that drafts:
        | ingredients | change | 0 | 300g plain flour |
      When I ask for a draft of "Apple pie"
      And I accept the proposal "300g plain flour"
      Then "Apple pie" shows the ingredients:
        | 300g plain flour |
        | 3 apples         |

  @planned
  @rule:draft-can-take-a-line-out
  Rule: A proposal can take a line out, and the line stays until it is taken

    Example: struck through, and still there
      Given a model that drafts:
        | ingredients | remove | 1 | 3 apples |
      When I ask for a draft of "Apple pie"
      Then the ingredients read:
        | 200g plain flour | mine  |
        | 3 apples         | going |
      And "Apple pie" shows the ingredients:
        | 200g plain flour |
        | 3 apples         |

    Example: turning the draft down leaves every struck line alone
      Given a model that drafts:
        | ingredients | remove | 1 | 3 apples |
      When I ask for a draft of "Apple pie"
      And I dismiss the draft
      Then "Apple pie" shows the ingredients:
        | 200g plain flour |
        | 3 apples         |

  @planned
  @rule:a-mark-up-the-app-cannot-honour-is-dropped
  Rule: A change or a removal that names no line is dropped, never guessed at

    Example: pointing past the end
      Given a model that drafts:
        | ingredients | change | 9 | 300g plain flour |
        | ingredients | remove | 7 | 3 apples         |
      When I ask for a draft of "Apple pie"
      Then the ingredients read:
        | 200g plain flour | mine |
        | 3 apples         | mine |

    Example: a line already marked up is not marked up twice
      Given a model that drafts:
        | ingredients | change | 0 | 300g plain flour |
        | ingredients | remove | 0 | 200g plain flour |
      When I ask for a draft of "Apple pie"
      Then the ingredients read:
        | 200g plain flour | going    |
        | 300g plain flour | becoming |
        | 3 apples         | mine     |

  @planned
  @rule:the-lot-includes-the-mark-ups
  Rule: Taking the whole draft applies every kind, not only the additions

    Example: one of each, in one press
      Given a model that drafts:
        | ingredients | change | 0 | 300g plain flour  |
        | ingredients | remove | 1 | 3 apples          |
        | ingredients | add    | 2 | a pinch of salt   |
      When I ask for a draft of "Apple pie"
      And I take the whole draft
      Then "Apple pie" shows the ingredients:
        | 300g plain flour |
        | a pinch of salt  |
      And there are no proposals
