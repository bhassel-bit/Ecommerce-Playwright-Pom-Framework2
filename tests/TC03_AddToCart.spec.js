const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { CategoryPage } = require('../pages/CategoryPage');
const { ProductPage } = require('../pages/ProductPage');
test('TC03_AddToCart @regression', async ({ page }) => {
    const home = new HomePage(page);
    const category = new CategoryPage(page);
    const product = new ProductPage(page);
    await home.goto();
    await home.openAllLaptopsAndNotebooks();
    await category.selectHP();
    await product.setDeliveryDate();
    await product.addToCart();
    await expect(product.success).toContainText('Success');
});
