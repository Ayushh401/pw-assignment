# DemoQA Book Store API - Data Guide

## 📍 Where to Find API Data

### 1. **API Documentation (Swagger UI)**
- **URL**: https://demoqa.com/swagger/
- **What you'll find**: Complete API documentation with all endpoints
- **Features**: Interactive testing, parameter descriptions, response formats

### 2. **Base URL**
- **API Base**: `https://demoqa.com`
- **Account endpoints**: `/Account/v1/`
- **BookStore endpoints**: `/BookStore/v1/`

## 📚 Available Books Data

### All Books Endpoint
- **URL**: `GET https://demoqa.com/BookStore/v1/Books`
- **Response**: Array of 8 books with complete details

### Book List (from actual API response):
1. **Git Pocket Guide** (ISBN: 9781449325862)
   - Author: Richard E. Silverman
   - Publisher: O'Reilly Media
   - Pages: 234

2. **Learning JavaScript Design Patterns** (ISBN: 9781449331818)
   - Author: Addy Osmani
   - Publisher: O'Reilly Media
   - Pages: 254

3. **Designing Evolvable Web APIs with ASP.NET** (ISBN: 9781449337711)
   - Author: Glenn Block et al.
   - Publisher: O'Reilly Media
   - Pages: 238

4. **Speaking JavaScript** (ISBN: 9781449365035)
   - Author: Axel Rauschmayer
   - Publisher: O'Reilly Media
   - Pages: 460

5. **You Don't Know JS** (ISBN: 9781491904244)
   - Author: Kyle Simpson
   - Publisher: O'Reilly Media
   - Pages: 278

6. **Programming JavaScript Applications** (ISBN: 9781491950296)
   - Author: Eric Elliott
   - Publisher: O'Reilly Media
   - Pages: 254

7. **Eloquent JavaScript, Second Edition** (ISBN: 9781593275846)
   - Author: Marijn Haverbeke
   - Publisher: No Starch Press
   - Pages: 472

8. **Understanding ECMAScript 6** (ISBN: 9781593277574)
   - Author: Nicholas C. Zakas
   - Publisher: No Starch Press
   - Pages: 352

## 🔐 User Management Data

### Create User
- **URL**: `POST https://demoqa.com/Account/v1/User`
- **Request Body**:
```json
{
  "userName": "your_username",
  "password": "YourPassword@123"
}
```
- **Response**:
```json
{
  "userID": "generated-uuid",
  "username": "your_username",
  "books": []
}
```

### Generate Token
- **URL**: `POST https://demoqa.com/Account/v1/GenerateToken`
- **Request Body**: Same as create user
- **Response**:
```json
{
  "token": "jwt-token-string",
  "expires": "2024-02-08T13:36:37.000Z",
  "status": "Success",
  "result": "User authorized successfully."
}
```

## 📖 Book Data Structure

### Single Book Response
```json
{
  "isbn": "9781449325862",
  "title": "Git Pocket Guide",
  "subTitle": "A Working Introduction",
  "author": "Richard E. Silverman",
  "publish_date": "2020-06-04T08:48:39.000Z",
  "publisher": "O'Reilly Media",
  "pages": 234,
  "description": "Book description...",
  "website": "http://chimera.labs.oreilly.com/books/1230000000561/index.html"
}
```

## 🛠️ How to Use This Data

### 1. **For Your UI Assignment**
- Use the books data to validate the search functionality
- The "Learning JavaScript Design Patterns" book has ISBN: `9781449331818`
- Use this exact title for your search test

### 2. **For API Testing**
- Create users with unique usernames (use timestamp)
- Use the generated userID for user operations
- Use book ISBNs for book operations
- Authentication required for most operations (use Bearer token)

### 3. **Data Sources**
- **Live API**: Always get fresh data from `https://demoqa.com/BookStore/v1/Books`
- **Swagger UI`: https://demoqa.com/swagger/ - Interactive API explorer
- **Test Files**: Check `tests/api/explore-api.spec.js` for working examples

## 🔍 Quick Test Commands

```bash
# Run the exploration test to see live data
npx playwright test tests/api/explore-api.spec.js --reporter=list

# Run all API tests
npx playwright test tests/api/ --reporter=list

# Run UI tests
npx playwright test tests/ui/ --reporter=list
```

## 📝 Important Notes

1. **Usernames must be unique** - Use timestamps or random numbers
2. **Password requirements**: Must include uppercase, lowercase, numbers, and special characters
3. **Authentication**: Most operations require Bearer token in Authorization header
4. **Rate Limiting**: Be careful with too many rapid requests
5. **Data Persistence**: Created users and books persist between test runs

## 🎯 Assignment Implementation Tips

### For UI Tests:
- Search for "Learning JavaScript Design Patterns"
- Validate: Title, Author, Publisher match the API data above
- Save to file: Use the exact format from the API response

### For API Tests:
- Use the actual book ISBNs from the list above
- Create unique users for each test run
- Validate response structures match the examples shown here
