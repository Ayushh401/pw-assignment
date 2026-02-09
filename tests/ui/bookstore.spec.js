const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

test.describe('UI: Book Store Application Tests', () => {
  let page;
  let context;

  test.beforeAll(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
  });

  test.afterAll(async () => {
    await context.close();
  });

  test('UI: Complete bookstore workflow', async () => {
    // Navigate to demoqa.com
    await page.goto('https://demoqa.com/');
    await expect(page).toHaveTitle(/DEMOQA/);

    // Navigate to Books Store Application
    await page.click('text=Book Store Application');
    await page.waitForLoadState('networkidle');

    // Login using newly created user (assuming user is already created manually)
    await page.click('button:has-text("Login")');
    await page.waitForSelector('#userName');
    
    // Fill login credentials (these should match your manually created user)
    await page.fill('#userName', 'testuser123');
    await page.fill('#password', 'Password@123');
    await page.click('#login');

    // Validate username and logout button after successful login
    await expect(page.locator('#userName-value')).toContainText('testuser123');
    await expect(page.locator('button:has-text("Log out")')).toBeVisible();

    // Click on bookstore button
    await page.click('button:has-text("Book Store")');
    await page.waitForLoadState('networkidle');

    // Search for "Learning JavaScript Design Patterns"
    await page.fill('#searchBox', 'Learning JavaScript Design Patterns');
    await page.keyboard.press('Enter');
    await page.waitForTimeout(2000);

    // Validate the search result contains this book
    const bookRow = page.locator('rt-tr:has-text("Learning JavaScript Design Patterns")');
    await expect(bookRow).toBeVisible();

    // Extract book details
    const title = await bookRow.locator('rt-td:nth-child(2)').textContent();
    const author = await bookRow.locator('rt-td:nth-child(3)').textContent();
    const publisher = await bookRow.locator('rt-td:nth-child(4)').textContent();

    // Print Title, Author and Publisher into a file
    const bookDetails = `Book Details:\nTitle: ${title}\nAuthor: ${author}\nPublisher: ${publisher}\n\n`;
    
    // Ensure output directory exists
    const outputDir = path.join(__dirname, '../../output');
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const outputFile = path.join(outputDir, 'book-details.txt');
    fs.writeFileSync(outputFile, bookDetails, 'utf8');

    console.log('Book details saved to:', outputFile);
    console.log(bookDetails);

    // Validate file was created and contains expected content
    expect(fs.existsSync(outputFile)).toBe(true);
    const fileContent = fs.readFileSync(outputFile, 'utf8');
    expect(fileContent).toContain('Learning JavaScript Design Patterns');
    expect(fileContent).toContain('Title:');
    expect(fileContent).toContain('Author:');
    expect(fileContent).toContain('Publisher:');

    // Click on logout
    await page.click('button:has-text("Log out")');
    
    // Verify logout was successful (should be redirected to login page)
    await expect(page.locator('#userName')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
  });
});
