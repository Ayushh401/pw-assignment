const { test, expect } = require('@playwright/test');

test.describe('API: GET Books - DemoQA Book Store', () => {
  
  test('GET Books - Fetch all books and validate response', async ({ request }) => {
    // GET Books API call
    const response = await request.get('https://demoqa.com/BookStore/v1/Books');
    
    // Validate status code
    expect(response.status()).toBe(200);
    
    // Parse response body
    const body = await response.json();
    console.log('All Books Response:', body);
    
    // Validate books array exists and has books
    expect(body.books).toBeDefined();
    expect(body.books.length).toBeGreaterThan(0);
    console.log(`Total books found: ${body.books.length}`);
  });

  test('GET Books - Validate specific book "Learning JavaScript Design Patterns"', async ({ request }) => {
    // GET Books API call
    const response = await request.get('https://demoqa.com/BookStore/v1/Books');
    
    // Validate status code
    expect(response.status()).toBe(200);
    
    // Parse response body
    const body = await response.json();
    
    // Find specific book
    const book = body.books.find(b => b.title === 'Learning JavaScript Design Patterns');
    expect(book).toBeTruthy();
    
    // Validate book details
    expect(book.title).toBe('Learning JavaScript Design Patterns');
    expect(book.author).toBe('Addy Osmani');
    expect(book.publisher).toBe("O'Reilly Media");
    expect(book.isbn).toBe('9781449331818');
    expect(book.pages).toBe(254);
    
    // Log book details (as per your example)
    console.log('Title:', book.title);
    console.log('Author:', book.author);
    console.log('Publisher:', book.publisher);
    
    // Additional validations
    expect(book.subTitle).toBe("A JavaScript and jQuery Developer's Guide");
    expect(book.pages).toBe(254);
  });

  test('GET Books - Validate response structure', async ({ request }) => {
    // GET Books API call
    const response = await request.get('https://demoqa.com/BookStore/v1/Books');
    
    // Validate status code
    expect(response.status()).toBe(200);
    
    // Parse response body
    const body = await response.json();
    
    // Validate response structure matches example
    expect(body).toHaveProperty('books');
    expect(Array.isArray(body.books)).toBe(true);
    
    // Validate first book structure
    if (body.books.length > 0) {
      const firstBook = body.books[0];
      expect(firstBook).toHaveProperty('isbn');
      expect(firstBook).toHaveProperty('title');
      expect(firstBook).toHaveProperty('subTitle');
      expect(firstBook).toHaveProperty('author');
      expect(firstBook).toHaveProperty('publisher');
      expect(firstBook).toHaveProperty('pages');
    }
  });

  test('GET Books - No authentication required', async ({ request }) => {
    // This test confirms that no auth token is needed for GET Books
    const response = await request.get('https://demoqa.com/BookStore/v1/Books');
    
    // Should succeed without authentication
    expect(response.status()).toBe(200);
    
    const body = await response.json();
    expect(body.books.length).toBeGreaterThan(0);
    
    console.log('✅ GET Books API works without authentication');
  });

  test('GET Books - Multiple book validations', async ({ request }) => {
    // GET Books API call
    const response = await request.get('https://demoqa.com/BookStore/v1/Books');
    
    expect(response.status()).toBe(200);
    const body = await response.json();
    
    // Validate multiple specific books exist
    const expectedBooks = [
      {
        title: 'Learning JavaScript Design Patterns',
        author: 'Addy Osmani',
        publisher: "O'Reilly Media"
      },
      {
        title: 'Git Pocket Guide',
        author: 'Richard E. Silverman',
        publisher: "O'Reilly Media"
      }
    ];
    
    expectedBooks.forEach(expectedBook => {
      const foundBook = body.books.find(b => b.title === expectedBook.title);
      expect(foundBook).toBeTruthy();
      expect(foundBook.author).toBe(expectedBook.author);
      expect(foundBook.publisher).toBe(expectedBook.publisher);
      
      console.log(`✅ Found "${expectedBook.title}" by ${expectedBook.author}`);
    });
  });
});
