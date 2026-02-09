## Screenshots# Playwright Automation Assignment


<img width="1440" height="900" alt="Screenshot 2026-02-09 at 10 21 00 PM" src="https://github.com/user-attachments/assets/8d8708d0-8485-4332-b6b3-ce2b8575a0b8" />
<img width="1440" height="900" alt="Screenshot 2026-02-09 at 10 21 08 PM" src="https://github.com/user-attachments/assets/8e6e2094-5476-49f0-a1a1-d0b5b1aedbee" />

This project contains UI and API automation tests using Playwright with JavaScript.

## Project Structure

```
playwright-assignment/<img width="1440" height="900" alt="Screenshot 2026-02-09 at 10 21 22 PM" src="https://github.com/user-attachments/assets/244a06b3-6f46-4d41-9135-a2fbcadc07cf" />

├── tests/
│   ├── ui/<img width="1440" height="900" alt="Screenshot 2026-02-09 at 10 21 35 PM" src="https://github.com/user-attachments/as![Uploading Screenshot 2026-02-09 at 10.22.08 PM.png…]()
sets/4d2c0a8d-16d2-487f-a63d-2d7016789bed" />

│   │   └── bookstore.spec.js    # UI automation tests for demoqa.com bookstore
│   └── api/
│       └── reqres.spec.js       # API automation tests for reqres.in
├── helpers/
│   └── fileHelper.js            # File operation utilities
├── output/                      # Generated test outputs (auto-created)
├── test-results/                # Playwright test reports (auto-created)
├── package.json
├── playwright.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npm run install:browsers
   ```

## Test Scenarios

### UI Tests (demoqa.com)

**Test Case: Complete Bookstore Workflow**

1. Navigate to "https://demoqa.com/"
2. Navigate to Books Store Application
3. Login using manually created user credentials
4. Validate username and logout button after successful login
5. Click on bookstore button
6. Search for "Learning JavaScript Design Patterns"
7. Validate the search result contains this book
8. Print Title, Author, and Publisher to a file
9. Click on logout

**Note:** You need to manually create a user on demoqa.com before running the UI tests. Update the credentials in `tests/ui/bookstore.spec.js` if needed.

### API Tests (reqres.in)

**Test Cases:**

1. **Create User:**
   - Create a new user via POST request
   - Validate response status code (201)
   - Extract and store userId

2. **Get User Details:**
   - Fetch the created user details via GET request
   - Validate the response contains correct user data

3. **Update User:**
   - Update user's name via PUT request
   - Validate the update was successful

4. **Delete User:**
   - Delete the user via DELETE request
   - Validate successful deletion

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Only UI Tests
```bash
npm run test:ui
```

### Run Only API Tests
```bash
npm run test:api
```

### Run Tests in Headed Mode (with browser window visible)
```bash
npm run test:headed
```

## View Test Reports

### HTML Report
```bash
npm run report
```

The HTML report will open in your default browser showing detailed test results, screenshots, and videos.

### Test Results Location
- HTML Report: `playwright-report/index.html`
- JSON Report: `test-results/results.json`
- Book Details Output: `output/book-details.txt`

## Test Output Files

After running the UI tests, you'll find:
- `output/book-details.txt` - Contains the book details (Title, Author, Publisher) for "Learning JavaScript Design Patterns"

## Configuration

The `playwright.config.js` file contains:
- Browser configurations (Chrome, Firefox, Safari)
- Reporting settings
- Test directory structure
- Base URL settings

## Troubleshooting

1. **Browser Installation Issues:**
   ```bash
   npx playwright install
   ```

2. **Permission Issues:**
   Ensure the output directory has write permissions for creating test output files.

3. **Login Failures:**
   - Verify user credentials in the test file
   - Ensure the user is manually created on demoqa.com
   - Check if the website is accessible

## Dependencies

- `@playwright/test`: Playwright test framework
- Node.js built-in modules: `fs`, `path`

## Author

Playwright Automation Assignment - UI and API Testing
