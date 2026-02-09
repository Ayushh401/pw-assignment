const { test, expect } = require('@playwright/test');
const { request } = require('@playwright/test');

test.describe('API: Book Store Tests', () => {
  let apiContext;
  let userId;
  let authToken;

  test.beforeAll(async () => {
    apiContext = await request.newContext({
      baseURL: 'https://demoqa.com',
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('API: Create user and validate response', async () => {
    const userData = {
      userName: `testuser_${Date.now()}`,
      password: 'Password@123'
    };

    const response = await apiContext.post('/Account/v1/User', {
      data: userData
    });

    // Validate response status code
    expect(response.status()).toBe(201);

    // Validate response body
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('userID');
    expect(responseBody).toHaveProperty('username', userData.userName);
    expect(responseBody).toHaveProperty('books');

    // Store userId for subsequent tests
    userId = responseBody.userID;
    console.log('Created user with ID:', userId);

    // Validate userId is not empty
    expect(userId).toBeTruthy();
    expect(userId).not.toBe('');
  });

  test('API: Generate token and validate', async () => {
    const loginData = {
      userName: `testuser_${Date.now()}`,
      password: 'Password@123'
    };

    const response = await apiContext.post('/Account/v1/GenerateToken', {
      data: loginData
    });

    // Validate response status code
    expect(response.status()).toBe(200);

    // Validate response body
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('token');
    expect(responseBody).toHaveProperty('expires');
    expect(responseBody).toHaveProperty('status');
    expect(responseBody).toHaveProperty('result');

    // Store token for authentication
    authToken = responseBody.token;
    console.log('Generated token successfully');

    // Validate token is not empty
    expect(authToken).toBeTruthy();
    expect(authToken).not.toBe('');
  });

  test('API: Get all books and validate response', async () => {
    const response = await apiContext.get('/BookStore/v1/Books');

    // Validate response status code
    expect(response.status()).toBe(200);

    // Validate response body structure
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('books');
    expect(Array.isArray(responseBody.books)).toBe(true);

    // Validate book structure
    if (responseBody.books.length > 0) {
      const firstBook = responseBody.books[0];
      expect(firstBook).toHaveProperty('isbn');
      expect(firstBook).toHaveProperty('title');
      expect(firstBook).toHaveProperty('subTitle');
      expect(firstBook).toHaveProperty('author');
      expect(firstBook).toHaveProperty('publish_date');
      expect(firstBook).toHaveProperty('publisher');
      expect(firstBook).toHaveProperty('pages');
      expect(firstBook).toHaveProperty('description');
      expect(firstBook).toHaveProperty('website');
    }

    console.log(`Retrieved ${responseBody.books.length} books`);
  });

  test('API: Get specific book by ISBN and validate', async () => {
    const isbn = '9781449325862'; // Known book ISBN

    const response = await apiContext.get(`/BookStore/v1/Book?ISBN=${isbn}`);

    // Validate response status code
    expect(response.status()).toBe(200);

    // Validate response body
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('isbn', isbn);
    expect(responseBody).toHaveProperty('title');
    expect(responseBody).toHaveProperty('author');
    expect(responseBody).toHaveProperty('publisher');

    console.log('Retrieved book details:', JSON.stringify({
      isbn: responseBody.isbn,
      title: responseBody.title,
      author: responseBody.author,
      publisher: responseBody.publisher
    }, null, 2));
  });

  test('API: Authorize user and validate', async () => {
    const loginData = {
      userName: `testuser_${Date.now()}`,
      password: 'Password@123'
    };

    const response = await apiContext.post('/Account/v1/Authorized', {
      data: loginData
    });

    // Validate response status code
    expect(response.status()).toBe(200);

    // Validate response is boolean
    const responseBody = await response.json();
    expect(typeof responseBody).toBe('boolean');

    console.log('User authorization status:', responseBody);
  });

  test('API: Add books to user collection', async () => {
    // First create a user and get token
    const userData = {
      userName: `testuser_books_${Date.now()}`,
      password: 'Password@123'
    };

    const createResponse = await apiContext.post('/Account/v1/User', {
      data: userData
    });
    const createUser = await createResponse.json();
    const newUserId = createUser.userID;

    const tokenResponse = await apiContext.post('/Account/v1/GenerateToken', {
      data: userData
    });
    const tokenData = await tokenResponse.json();
    const userToken = tokenData.token;

    // Add books to user collection
    const booksData = {
      userId: newUserId,
      collectionOfIsbns: [
        { isbn: '9781449325862' },
        { isbn: '9781449331818' }
      ]
    };

    const response = await apiContext.post('/BookStore/v1/Books', {
      data: booksData,
      headers: {
        'Authorization': `Bearer ${userToken}`
      }
    });

    // Validate response status code
    expect(response.status()).toBe(201);

    // Validate response body
    const responseBody = await response.json();
    expect(Array.isArray(responseBody)).toBe(true);

    console.log('Added books to user collection:', responseBody);
  });

  test('API: Get user details and validate', async () => {
    // Create a user first
    const userData = {
      userName: `testuser_details_${Date.now()}`,
      password: 'Password@123'
    };

    const createResponse = await apiContext.post('/Account/v1/User', {
      data: userData
    });
    const createUser = await createResponse.json();
    const testUserId = createUser.userID;

    const response = await apiContext.get(`/Account/v1/User/${testUserId}`);

    // Validate response status code
    expect(response.status()).toBe(200);

    // Validate response body structure
    const responseBody = await response.json();
    expect(responseBody).toHaveProperty('userId', testUserId);
    expect(responseBody).toHaveProperty('username', userData.userName);
    expect(responseBody).toHaveProperty('books');

    console.log('Retrieved user details:', JSON.stringify({
      userId: responseBody.userId,
      username: responseBody.username,
      booksCount: responseBody.books ? responseBody.books.length : 0
    }, null, 2));
  });

  test('API: Delete user and validate deletion', async () => {
    // Create a user first
    const userData = {
      userName: `testuser_delete_${Date.now()}`,
      password: 'Password@123'
    };

    const createResponse = await apiContext.post('/Account/v1/User', {
      data: userData
    });
    const createUser = await createResponse.json();
    const deleteUserId = createUser.userID;

    const response = await apiContext.delete(`/Account/v1/User/${deleteUserId}`);

    // Validate response status code
    expect(response.status()).toBe(204);

    // Validate response body is empty for successful deletion
    const responseBody = await response.text();
    expect(responseBody).toBe('');

    console.log('Successfully deleted user with ID:', deleteUserId);
  });
});
