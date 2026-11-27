class LogIn {

    constructor(page) {
        
        this.page = page;
        this.userEmail = page.getByTestId('login-username-input');
        this.userPass = page.getByTestId('login-password-input');
        this.signIn = page.getByTestId('login-submit-btn');

    }

    async goTo() {

        await this.page.goto("https://www.qaplayground.com/bank");
        console.log(await this.page.title());
    }

    async loginProcess() {
        await this.userEmail.fill("standard_user");
        await this.userPass.fill("bank_sauce");
        await this.signIn.click();

    }
}

module.exports = { LogIn };