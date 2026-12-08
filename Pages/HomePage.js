const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {
        this.page = page;

        this.searchBox = page.locator('#small-searchterms');
        this.searchButton = page.locator('input[value="Search"]');
    }

    async navigate() {
        await this.page.goto('https://demowebshop.tricentis.com/');
    }

    async searchProduct(productName) {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }
}

module.exports = HomePage;