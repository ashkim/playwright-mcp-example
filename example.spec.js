// @ts-check
const { test, expect } = require('@playwright/test');

test('basic test', async ({ page }) => {
  console.log('Navigating to example.com...');
  await page.goto('https://example.com/');
  
  console.log('Checking page title...');
  const title = await page.title();
  console.log(`Page title: ${title}`);
  
  // Verify that the page has the expected title
  expect(title).toBe('Example Domain');
  
  // Take a screenshot
  console.log('Taking a screenshot...');
  await page.screenshot({ path: 'example-test.png' });
  
  console.log('Test completed successfully!');
});
