# Backend Practice Project

This project is where I practiced and implemented different backend concepts using Node.js, Express.js, MongoDB, and Mongoose.

Started with basic CRUD operations and gradually added more backend features like filtering, sorting, pagination, cursor pagination, authentication, authorization, password hashing, and validation middleware.

## Tech Stack

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose
* JWT
* bcrypt
* express-validator

---

# Features

## CRUD Operations

* Create User
* Get Users
* Update User
* Delete User

---

## Filtering

Implemented query-based filtering.

Example:

```bash
/api/v1/data?name=bhavish
Sorting

Implemented dynamic sorting functionality.

Example:

/api/v1/data?sortBy=name:asc

Supports:

Ascending order
Descending order
Pagination

Implemented offset-based pagination using:

page
limit
skip()

Example:

/api/v1/data?page=1&limit=5
Cursor Pagination

Implemented cursor-based pagination for handling larger datasets efficiently.

Used:

MongoDB ObjectId
limit + 1 logic
hasMore handling

Example:

/api/v1/data?cursor=<cursor_id>&limit=5
Authentication

Implemented JWT authentication.

Features:

User Signup
User Login
Token generation
Protected routes
Authorization

Implemented middleware-based route protection using Bearer Token authentication.

Currently:

Only authenticated users can access protected routes
RBAC middleware added for authorization handling
Password Hashing

Used bcrypt with mongoose pre-save middleware for secure password storage.

Passwords are hashed before storing into MongoDB.

Validation

Implemented request validation using express-validator.

Validated:

Name
Email
Password
Query params
Cursor id
MongoDB Concepts Used
Filtering
Sorting
Pagination
Cursor Queries
Mongoose Middleware
MongoDB Atlas Integration
Folder Structure
controllers/
middleware/
models/
routes/
services/
validators/
Sample Routes
Create User
POST /api/v1/data
Get Users
GET /api/v1/data
Get Users With Pagination
GET /api/v1/data?page=1&limit=5
Get Users With Sorting
GET /api/v1/data?sortBy=name:asc
Get Users With Cursor Pagination
GET /api/v1/data?cursor=<cursor_id>&limit=5
Signup
POST /api/v1/data/signup
Login
POST /api/v1/data/login

Returns JWT token after successful authentication.

Future Improvements
Global Error Handling
Aggregation Pipelines
Swagger Documentation
Redis Caching
Deployment


Author

Bhavish Trehan
