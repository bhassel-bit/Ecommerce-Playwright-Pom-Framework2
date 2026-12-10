class LoginPage {
    constructor(page) {
        this.email = page.getByRole('textbox', { name: 'E-Mail Address' });
        this.password = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }
    async login(username, password) {
        await this.email.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}
module.exports = { LoginPage };
