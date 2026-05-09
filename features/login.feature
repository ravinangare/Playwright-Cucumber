Feature: Login Functionality

@sanity
Scenario: Successful Login
    Given the user is on the login page
    When the user enters valid credentials
    And clicks the login button
    Then the user should be redirected to the dashboard
@regression
Scenario: Unsuccessful Login with Invalid Credentials
    Given the user is on the login page
    When the user enters invalid credentials
    And clicks the login button
    Then an error message should be displayed indicating invalid login
@regression
Scenario: Forgot Password Link
    Given the user is on the login page
    When the user clicks on the "Forgot Password" link
    Then the user should be redirected to the password recovery page    