const { test } = require('@playwright/test');

const HomePage = require('../Pages/HomePage');
const SearchResultPage = require('../Pages/SearchResultPage');
const ProductPage = require('../Pages/ProductPage');

test.only('Search and Add Product to Cart', async ({ page }) => {

    const homePage = new HomePage(page);
    const searchPage = new SearchResultPage(page);
    const productPage = new ProductPage(page);

    await homePage.navigate();

    await homePage.searchProduct('Laptop');

    await searchPage.verifyResults();

    await searchPage.openFirstProduct();

    await productPage.addToCart();

    await productPage.verifyAddedToCart();
});