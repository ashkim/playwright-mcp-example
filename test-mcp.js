// Simple script to test Playwright functionality
const { chromium } = require('playwright');

(async () => {
  console.log('Launching browser...');
  // Use headless mode for more reliable execution
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('Navigating to example.com...');
  await page.goto('https://example.com');

  console.log('Taking a screenshot...');
  await page.screenshot({ path: 'example.png' });

  console.log('Getting page title...');
  const title = await page.title();
  console.log(`Page title: ${title}`);

  console.log('Closing browser...');
  await browser.close();
  console.log('Test completed successfully!');
})().catch(err => {
  console.error('Error during test execution:', err);
  process.exit(1);
});
