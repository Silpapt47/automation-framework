Feature: Login functionality

@smoke @regression
  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid username and password
    And I click the login button
    Then I should be logged in successfully

@regression
  Scenario: Login with invalid credentials
    Given I am on the login page
    When I enter invalid username and password
    Then I should not be logged in