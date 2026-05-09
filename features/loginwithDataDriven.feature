Feature: Data Driven Testing for Login Functionality

  Scenario Outline: Login with valid credentials
    Given the user is on the login page
    When the user enters "<username>" and "<password>"
    And clicks the login button
    Then the user should be redirected to the dashboard
  Examples:
    | username    | password   |
    | Admin       | admin123   |
    | Admin       | admin123   |

    Scenario Outline: Login with invalid credentials
    Given the user is on the login page
    When the user enters "<username>" and "<password>"
    And clicks the login button
    Then an error message should be displayed indicating invalid login
  Examples:
    | username    | password   |
    | Admin1      | admin123   |
    | Admin2      | admin123   |