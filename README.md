# MERN Authentication Learning

This repository documents my journey of learning and implementing authentication in the MERN stack, from fundamental authentication concepts to complete frontend and backend integration.

The objective of this repository is to understand how authentication works from first principles and implement a functional JWT-based authentication system using React, Node.js, Express.js and MongoDB.

**Project Status: Completed — December 31, 2026**

## Learning Progress

### Part 1 — Frontend Authentication

- [x] Context API and global authentication state
- [x] Login flow and token handling
- [x] Protected routes and redirects
- [x] Logout and authentication error handling

### Part 2 — Backend Authentication

- [x] User registration and password hashing
- [x] User login and JWT
- [x] Authentication middleware and protected APIs
- [x] Frontend and backend integration

## Learning 01 — Context API

**Status: Completed**

In this stage, I learned and implemented:

- Context API and how it solves prop drilling.
- `createContext`, Provider and `useContext`.
- AuthProvider and global user state.
- Derived authentication status.
- Custom `useAuth()` hook.
- Mock login and logout functionality.
- Basic client-side route protection.

## Learning 02 — Login Flow and Token Handling

**Status: Completed**

In this stage, I learned and implemented:

- Login flow and mock credential verification.
- Authentication tokens and localStorage.
- JSON serialization and deserialization.
- Restoring authentication state after page refresh.
- Authentication initialization and loading states.
- Asynchronous login and error handling.
- Conditional navigation and authentication-based redirects.
- Logout and persistent authentication data cleanup.

I also learned about HTTP Authorization headers, Bearer tokens and the security considerations of storing tokens in localStorage.

## Learning 03 — Protected Routes and Redirects

**Status: Completed**

In this stage, I learned and implemented:

- Reusable ProtectedRoute component.
- Centralized authentication checks.
- Nested routes and the `Outlet` component.
- Removing duplicated authentication logic.
- Understanding the `useLocation()` hook.
- Passing and retrieving navigation state.
- Redirecting users to their originally requested page after login.
- Managing browser history using `replace`.

## Learning 04 — Logout and Authentication Error Handling

**Status: Completed**

In this stage, I learned and implemented:

- Centralized logout functionality inside AuthProvider.
- Reusable logout function through Context API.
- Clearing persistent authentication data.
- Resetting global authentication state.
- Handling logout redirects and browser history.

I also learned about token expiration, HTTP 401 and 403 responses, and how the frontend should respond to invalid or expired authentication tokens.

Real backend token verification and frontend authentication error handling were implemented during the subsequent learning stages.

## Learning 05 — User Registration and Password Hashing

**Status: Completed**

In this stage, I learned and implemented:

- Backend authentication setup using Express and MongoDB.
- User schema and Mongoose model.
- Email normalization and unique email constraints.
- User input validation.
- Password hashing using bcrypt and salt rounds.
- Password length and byte-limit validation.
- User registration API using Express Router.
- Duplicate email detection and MongoDB duplicate key error handling.
- Appropriate HTTP status codes and safe API responses.
- Independent backend API testing.

The registration API stores user information in MongoDB with securely hashed passwords and prevents password hashes from being exposed in API responses.

## Learning 06 — User Login and JWT Authentication

**Status: Completed**

In this stage, I learned and implemented:

- Real user login flow and credential verification.
- Login input validation and email normalization.
- Explicit password hash retrieval using `.select("+password")`.
- Password verification using `bcrypt.compare()`.
- Generic error responses for invalid credentials.
- Session-based versus token-based authentication concepts.
- JWT structure, including header, payload and signature.
- JWT generation using the `jsonwebtoken` package.
- Token signing using the HS256 algorithm.
- JWT secret management using environment variables.
- Token expiration configuration.
- JWT configuration validation during server startup.
- Safe login responses containing authentication tokens and user information.
- Login API testing and HTTP status code handling.

The backend verifies registered user credentials and generates signed authentication tokens after successful login.

## Learning 07 — Authentication Middleware and Protected APIs

**Status: Completed**

In this stage, I learned and implemented:

- Reusable authentication middleware using Express.
- Authentication middleware and request lifecycle.
- Authorization header retrieval and validation.
- Bearer token extraction.
- JWT verification using `jwt.verify()`.
- MongoDB ObjectId format validation.
- Attaching authenticated user identity to `req.user`.
- Middleware execution and control flow using `next()`.
- JWT expiration and authentication error handling.
- Public and protected backend routes.
- Protected profile API implementation.
- Retrieving authenticated user information from MongoDB.
- Safe profile responses without sensitive information.
- Protected API testing.

I also learned about resource ownership, backend authorization, ownership-based database queries and the prevention of unauthorized access to private user resources.

The backend supports JWT-based authentication for protected APIs through reusable authentication middleware.

## Learning 08 — Frontend and Backend Integration

**Status: Completed**

In this final stage, I learned and implemented:

- Connecting the React frontend to the Express backend.
- CORS configuration for frontend and backend communication.
- API URL configuration using Vite environment variables.
- Registration form integration with the real backend API.
- Login form integration and removal of mock authentication.
- Handling asynchronous API requests using the Fetch API.
- Storing backend-generated JWTs in localStorage.
- Updating global authentication state using real backend responses.
- Sending authenticated requests using Authorization headers and Bearer tokens.
- Retrieving authenticated user information through the protected Profile API.
- Backend-validated authentication state restoration after page refresh.
- Authentication loading states and protected route handling.
- Centralized logout and invalid or expired token handling.
- Registration, login and protected API error handling.
- Manual testing of the integrated authentication workflow.

The frontend and backend now work together as a complete JWT-based MERN authentication learning application.

## API Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Verify credentials and generate a JWT | Public |
| GET | `/api/auth/profile` | Retrieve authenticated user profile | Required |

## Authentication Flow

1. A user registers through the React frontend.
2. The Express backend validates the submitted information, hashes the password using bcrypt and stores the user in MongoDB.
3. The user logs in using their registered credentials.
4. The backend verifies the credentials and generates a signed JWT.
5. The frontend stores the token and updates the global authentication state.
6. Protected API requests include the JWT in the Authorization header.
7. Authentication middleware verifies the token and attaches the authenticated user identity to the request.
8. The protected API retrieves and returns the authenticated user's information.
9. After a page refresh, AuthProvider validates the stored token through the backend and restores authentication state.
10. Logout clears locally stored authentication data and resets global user state.

## Tech Stack

### Frontend

- React
- React Router
- JavaScript
- CSS
- Vite
- Context API
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- JSON Web Tokens (JWT)
- dotenv
- CORS

## Key Learning Outcomes

Through this repository, I developed an understanding of:

- Authentication versus authorization.
- Password hashing and credential verification.
- Session-based versus token-based authentication.
- JWT generation, verification and expiration.
- Frontend and backend route protection.
- Global authentication state management.
- Authentication middleware and request lifecycle.
- Backend-validated authentication persistence.
- Secure handling of user information in API responses.
- Full-stack authentication integration.

## Repository Status

**Completed — December 31, 2026**

All planned authentication learning stages have been completed.

The application supports real user registration, password hashing, login, JWT-based authentication, protected backend APIs, protected frontend routes, authentication state restoration and centralized logout.

The mock frontend authentication system has been replaced with real backend authentication.
 
This repository was created for learning and experimentation rather than production use. Advanced authentication features such as refresh tokens, HTTP-only cookie-based token storage, server-side token revocation, rate limiting and additional security hardening are outside the scope of this implementation.

This project serves as the foundation for implementing authentication in future full-stack applications.