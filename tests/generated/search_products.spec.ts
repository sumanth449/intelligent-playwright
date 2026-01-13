import { test, expect } from '../../fixtures/browser.fixture';
import testData from '../../data/testData.json';

/**
 * Data Driven Test Suite
 * Iterates through testData.json to perform multiple product searches
 * Best Practice: Parameterization reduces code duplication and allows easy data expansion
 */
for (const data of testData) {
    test(`Verify search results for ${data.product}`, async ({ searchPage }) => {
        // Navigate to the app
        await searchPage.goto();

        // Search for the product from external data
        await searchPage.searchProduct(data.product);

        // Get the count of resulting products
        const productCount = await searchPage.productListItems().count();

        // Validate based on expected minimum count from data
        console.log(`Found ${productCount} items for ${data.product}`);
        expect(productCount).toBeGreaterThanOrEqual(data.minCount);
    });
}
