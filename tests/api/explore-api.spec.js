const { test, expect } = require('@playwright/test');
const { request } = require('@playwright/test');

test.describe('API: Explore DemoQA Book Store', () => {
  let apiContext;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: 'https://demoqa.com',
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('Explore: Get all books and show data structure', async () => {
    console.log('\n=== GET ALL BOOKS ===');
    console.log('URL: https://demoqa.com/BookStore/v1/Books');
    
    const response = await apiContext.get('/BookStore/v1/Books');
    
    console.log('Status Code:', response.status());
    console.log('Headers:', response.headers());
    
    const responseBody = await response.json();
    console.log('\nBooks Data Structure:');
    console.log(JSON.stringify(responseBody, null, 2));
    
    // Show where to find specific book data
    if (responseBody.books && responseBody.books.length > 0) {
      console.log('\n=== FIRST BOOK DETAILS ===');
      const firstBook = responseBody.books[0];
      console.log('ISBN:', firstBook.isbn);
      console.log('Title:', firstBook.title);
      console.log('Author:', firstBook.author);
      console.log('Publisher:', firstBook.publisher);
      console.log('You can use this ISBN to get specific book details');
    }
  });

  test('Explore: Get specific book by ISBN', async () => {
    const isbn = '9781449325862'; // Using a known ISBN from the books list
    
    console.log('\n=== GET SPECIFIC BOOK ===');
    console.log(`URL: https://demoqa.com/BookStore/v1/Book?ISBN=${isbn}`);
    
    const response = await apiContext.get(`/BookStore/v1/Book?ISBN=${isbn}`);
    
    console.log('Status Code:', response.status());
    
    const responseBody = await response.json();
    console.log('\nSpecific Book Data:');
    console.log(JSON.stringify(responseBody, null, 2));
  });

  test('Explore: Try to create user (show data format)', async () => {
    console.log('\n=== CREATE USER ===');
    console.log('URL: https://demoqa.com/Account/v1/User');
    console.log('Method: POST');
    
    const userData = {
      userName: `testuser_${Date.now()}`,
      password: 'Password@123'
    };
    
    console.log('Request Body:', JSON.stringify(userData, null, 2));
    
    const response = await apiContext.post('/Account/v1/User', {
      data: userData
    });
    
    console.log('Status Code:', response.status());
    console.log('Response Headers:', response.headers());
    
    if (response.status() === 201) {
      const responseBody = await response.json();
      console.log('\nCreated User Data:');
      console.log(JSON.stringify(responseBody, null, 2));
      console.log('\nUser ID:', responseBody.userID);
      console.log('You can use this User ID for other operations');
    }
  });

  test('Explore: Show API Documentation Location', async () => {
    console.log('\n=== API DOCUMENTATION ===');
    console.log('You can find the complete API documentation at:');
    console.log('https://demoqa.com/swagger/');
    console.log('\nThis Swagger UI shows all available endpoints:');
    console.log('- Account endpoints (Create, Authorize, Generate Token, Get/Delete User)');
    console.log('- BookStore endpoints (Get Books, Get Book, Add/Remove Books)');
    console.log('\nEach endpoint shows:');
    console.log('- HTTP method (GET, POST, PUT, DELETE)');
    console.log('- Required parameters');
    console.log('- Request body format');
    console.log('- Response format');
    console.log('- Status codes');
  });
});
