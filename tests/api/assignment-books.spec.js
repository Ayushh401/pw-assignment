const { test, expect } = require('@playwright/test');

test.describe('API: Assignment - Books Validation', () => {
  
  test('GET Books API - Assignment Requirement', async ({ request }) => {
    // Exact API call as per assignment
    const response = await request.get('https://demoqa.com/BookStore/v1/Books');
    
    // Validate status code
    expect(response.status()).toBe(200);

    // Get response body
    const body = await response.json();
    console.log(body);

    // Validate books exist
    expect(body.books.length).toBeGreaterThan(0);
    
    // Find and validate "Learning JavaScript Design Patterns" book
    const book = body.books.find(b => b.title === 'Learning JavaScript Design Patterns');
    expect(book).toBeTruthy();

    console.log('Title:', book.title);
    console.log('Author:', book.author);
    console.log('Publisher:', book.publisher);
    
    // Additional validations for assignment
    expect(book.title).toBe('Learning JavaScript Design Patterns');
    expect(book.author).toBe('Addy Osmani');
    expect(book.publisher).toBe("O'Reilly Media");
    expect(book.isbn).toBe('9781449331818');
  });
});
