# Library Book Management API

You're working on a REST API for a library management system that handles book inventory and borrowing records. The API has several endpoints for managing books, but users are reporting that they can't properly search for books by genre and some book updates are failing silently. Your task is to identify and fix the bugs in the existing Express.js application.

| | |
|---|---|
| **Difficulty** | Easy |
| **Role** | Backend Developer |
| **Score** | 50 points |
| **Time Limit** | 30 minutes |
| **Focus Areas** | filtering, validation, error handling, crud, data integrity |

---

# Problem Description

The library management system's REST API is experiencing several issues that are preventing proper functionality. Library staff have reported the following problems:

- Book searches by genre are not returning the expected results
- Some API responses are returning incorrect status codes
- Book creation is failing validation even with valid data
- Error handling is inconsistent across different endpoints

Your task is to debug the existing codebase and fix all issues so that the test suite passes completely. The API should properly handle book management operations including creation, retrieval, updating, and deletion with appropriate validation and error handling.

## Data Model

The Book resource has the following structure:

| Field | Type | Required | Constraints | Description |
|-------|------|----------|-------------|-------------|
| title | string | Yes | 1-200 characters | The title of the book |
| author | string | Yes | 2-100 characters | The author's name |
| isbn | string | Yes | Pattern: ^(978\|979)\d{10}$ | 13-digit ISBN number starting with 978 or 979 |
| genre | string | Yes | Enum: fiction, non-fiction, mystery, romance, sci-fi, biography, history, children | The genre category of the book |
| publishedYear | integer | No | 1000-2024 | The year the book was published |
| availableCopies | integer | Yes | 0-100 | Number of copies currently available for borrowing |

---

# Requirements

Fix the bugs in the existing codebase to ensure:

## Core Functionality
- All CRUD operations work correctly (Create, Read, Update, Delete)
- Book filtering by genre returns all matching books
- Proper HTTP status codes are returned for all operations
- Data validation works correctly for all required and optional fields

## Validation Requirements
- Required fields must be validated and return appropriate error messages
- ISBN format must be properly validated (13 digits: 978/979 + 10 digits)
- Genre values must be restricted to the allowed enum values
- String length constraints must be enforced
- Numeric constraints must be enforced for year and available copies

## Error Handling
- Return 404 status code when resources are not found
- Return 201 status code when resources are successfully created
- Return 400 status code for validation errors
- Error responses should follow the format: `{ "error": "message", "errors": [...] }`
- Success responses should follow the format: `{ "data": {...} }`

---

# API Endpoints

The API should support the following endpoints:

## GET /books
Retrieve all books, with optional genre filtering.

**Query Parameters:**
- `genre` (optional): Filter books by genre

**Example Request:**
```
GET /books?genre=fiction
```

**Example Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "isbn": "9780743273565",
      "genre": "fiction",
      "publishedYear": 1925,
      "availableCopies": 3
    }
  ]
}
```

## GET /books/:id
Retrieve a specific book by ID.

**Example Request:**
```
GET /books/1
```

**Example Response (Success):**
```json
{
  "data": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "9780743273565",
    "genre": "fiction",
    "publishedYear": 1925,
    "availableCopies": 3
  }
}
```

**Example Response (Not Found):**
```json
{
  "error": "Resource not found"
}
```

## POST /books
Create a new book.

**Example Request:**
```json
{
  "title": "1984",
  "author": "George Orwell",
  "isbn": "9780451524935",
  "genre": "fiction",
  "publishedYear": 1949,
  "availableCopies": 5
}
```

**Example Response (Success):**
```json
{
  "data": {
    "id": 2,
    "title": "1984",
    "author": "George Orwell",
    "isbn": "9780451524935",
    "genre": "fiction",
    "publishedYear": 1949,
    "availableCopies": 5
  }
}
```

**Example Response (Validation Error):**
```json
{
  "error": "Validation failed",
  "errors": [
    "Title is required",
    "ISBN format is invalid"
  ]
}
```

## PUT /books/:id
Update an existing book.

**Example Request:**
```json
{
  "title": "1984 (Updated Edition)",
  "author": "George Orwell",
  "isbn": "9780451524935",
  "genre": "fiction",
  "publishedYear": 1949,
  "availableCopies": 3
}
```

## DELETE /books/:id
Delete a book.

**Example Response:**
```json
{
  "message": "Deleted successfully"
}
```

---

# Getting Started

To run the application and tests:

```bash
# Install dependencies
npm install

# Run tests to see current failures
npm test

# Start the development server
npm start
```

The server will start on port 3000. Fix all bugs until the test suite passes completely.