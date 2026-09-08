Feature: Inventory

@smoke @regression
  Scenario: Access inventory with authenticated session
    Given I am logged in
    When I navigate to the inventory page
    Then I should see the inventory page