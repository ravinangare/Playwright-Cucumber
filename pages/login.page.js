class LoginPage {
    constructor(page){
        this.page = page;
        this.usernameInput = "input[name='username']";
        this.passwordInput = "input[name='password']";
        this.loginButton = ".orangehrm-login-button";
        this.fogotPasswordLink = ".orangehrm-login-forgot-header";
    }
    async navigate(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    }
    async login(username, password){
        await this.page.locator(this.usernameInput).fill(username);
        await this.page.locator(this.passwordInput).fill(password);
    }
    async clickLoginButton(){
        await this.page.locator(this.loginButton).click();
    }
    async clickForgotPasswordLink(){
        await this.page.locator(this.fogotPasswordLink).click();
    }
}
module.exports = {LoginPage};