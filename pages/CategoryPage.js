class CategoryPage {
    constructor(page) {
        this.hpProduct = page.locator('h4').getByRole('link', { name: 'HP LP3065', exact: true });
    }
    async selectHP() { await this.hpProduct.click(); }
}
module.exports = { CategoryPage };
