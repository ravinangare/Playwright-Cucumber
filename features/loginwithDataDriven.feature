Feature: Data Driven Testing for Login Functionality

  Scenario Outline: Login with valid credentials
    Given the user is on the login page
    When the user enters "<username>" and "<password>"
    And clicks the login button
    Then the user should be redirected to the dashboard

  Examples:
    | username   | password   |
    | user1      | pass1      |
    | user2      | pass2      |
    | user3      | pass3      | 
    | user4      | pass4      |