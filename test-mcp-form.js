// Test script for Playwright MCP integration
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  // Get the absolute path to the test-page.html file
  const testPagePath = path.resolve(__dirname, 'test-page.html');
  const fileUrl = `file://${testPagePath}`;

  console.log(`Navigating to ${fileUrl}...`);
  await page.goto(fileUrl);

  // Fill out the form
  console.log('Filling out the form...');
  await page.fill('#name', 'Test User');
  await page.fill('#email', 'test@example.com');
  await page.selectOption('#country', 'us');
  await page.fill('#message', 'This is a test message from Playwright MCP integration.');

  // Take a screenshot before submission
  console.log('Taking a screenshot before submission...');
  await page.screenshot({ path: 'before-submit.png' });

  // Submit the form
  console.log('Submitting the form...');
  await page.click('button[type="submit"]');

  // Wait for the result to be displayed
  await page.waitForSelector('#result:visible');

  // Take a screenshot after submission
  console.log('Taking a screenshot after submission...');
  await page.screenshot({ path: 'after-submit.png' });

  // Verify the form data in the result
  const formDataText = await page.textContent('#formData');
  const formData = JSON.parse(formDataText);

  expect(formData.name).toBe('Test User');
  expect(formData.email).toBe('test@example.com');
  expect(formData.country).toBe('us');
  expect(formData.message).toBe('This is a test message from Playwright MCP integration.');

  console.log('Test completed successfully!');

  // Close the browser
  await browser.close();
})().catch(err => {
  console.error('Error during test execution:', err);
  process.exit(1);
});
