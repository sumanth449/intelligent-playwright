import { test as base, expect as baseExpect } from '@playwright/test';
import { SearchPage } from '../pages/SearchPage';

/**
 * Global fixtures for the test framework
 * This extends Playwright's base test with custom fixtures
 */
type MyFixtures = {
    /**
     * customBrowser fixture (previously requested)
     * This demonstrating custom lifecycle hooks
     */
    customBrowser: void;

    /**
     * searchPage fixture
     * Auto-initializes the SearchPage object for each test
     * Best practice: Use fixtures for Page Objects to keep tests clean
     */
    searchPage: SearchPage;
};

/**
 * Extended test object with custom fixtures
 */
export const test = base.extend<MyFixtures>({
    customBrowser: async ({ browser }, use) => {
        console.log('Browser launched:', browser.browserType().name());
        await use();
        console.log('Test completed, browser session ended');
    },

    searchPage: async ({ page }, use) => {
        const searchPage = new SearchPage(page);
        await use(searchPage);
    },
});

/**
 * Re-export expect for convenience
 */
export { baseExpect as expect };
