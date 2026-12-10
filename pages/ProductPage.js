class ProductPage {
    constructor(page) {
        this.deliveryDate = page.getByRole('textbox', { name: '* Delivery Date' });
        this.cartButton = page.getByRole('button', { name: 'Add to Cart' });
        this.wishlistButton = page.locator("//div//button//i[@class='fa-solid fa-heart']");
        this.success = page.getByText('Success: You have added HP');
    }
    async setDeliveryDate(days = 5) {
        const date = new Date();
        date.setDate(date.getDate() + days);
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        await this.deliveryDate.fill(`${yyyy}-${mm}-${dd}`);
    }
    async addToCart() { await this.cartButton.click(); }
    async addToWishlist() { await this.wishlistButton.click(); }
}
module.exports = { ProductPage };
