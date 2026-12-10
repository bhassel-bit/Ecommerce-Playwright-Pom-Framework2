class HomePage {
    constructor(page) {
        this.page = page;
        this.myAccount = page.locator('.fa-solid.fa-user');
        this.loginLink = page.getByRole('link', { name: 'Login', exact: true });
        this.laptopsMenu = page.getByRole('link', { name: 'Laptops & Notebooks', exact: true });
        this.allLaptops = page.getByRole('link', { name: 'Show All Laptops & Notebooks' });
        this.checkoutLink = page.getByRole('link', { name: /Checkout/ }).first();
    }
    async goto() { await this.page.goto('https://cloudberrystore.services/'); }
    async openLogin() { await this.myAccount.click(); await this.loginLink.click(); }
    async openAllLaptopsAndNotebooks() { await this.laptopsMenu.click(); await this.allLaptops.click(); }
    async goToCheckout() { await this.checkoutLink.click(); }
}
module.exports = { HomePage };
