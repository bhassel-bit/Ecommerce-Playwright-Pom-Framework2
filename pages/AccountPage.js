class AccountPage {
    constructor(page) {
        this.heading = page.locator('h1');
        this.affiliateLink = page.getByRole('link', { name: 'Affiliate', exact: true });
    }
    async openAffiliate() { await this.affiliateLink.click(); }
}
module.exports = { AccountPage };
