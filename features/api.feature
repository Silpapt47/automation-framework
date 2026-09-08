Feature: API Testing

@regression
  Scenario: Get a user successfully
    When I send a GET request for user 1
    Then the API response status should be 200
    And the response should contain user id 1

@regression
  Scenario: Create a new user
    When I send a POST request to create a user
    Then the API response status should be 201
    And the response should contain the created user's name

@regression
  Scenario: Get an invalid user
    When I send a GET request for an invalid user
    Then the API response status should be 404