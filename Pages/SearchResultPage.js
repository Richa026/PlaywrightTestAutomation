const { expect } = require('@playwright/test');

class SearchResultPage {

    constructor(page) {
        this.page = page;

        this.productLink = page.locator('.product-title').first();
    }

    async verifyResults() {
        await expect(this.productLink).toBeVisible();
    }

    async openFirstProduct() {
        await this.productLink.click();
    }
}

module.exports = SearchResultPage;
