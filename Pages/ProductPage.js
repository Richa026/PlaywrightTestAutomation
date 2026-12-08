const { expect } = require('@playwright/test');

class ProductPage {

    constructor(page) {
        this.page = page;

        this.addToCartButton = page.locator('#add-to-cart-button-31');
        this.successNotification = page.locator('.bar-notification.success');
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async verifyAddedToCart() {
        await expect(this.successNotification).toContainText(
            'The product has been added'
        );
    }
}

module.exports = ProductPage;