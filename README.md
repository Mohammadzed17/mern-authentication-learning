# MERN Authentication Learning

This repository documents my journey of learning and implementing authentication in the MERN stack.

The objective is to understand how authentication works from the ground up, starting with frontend authentication state management and gradually moving towards secure backend authentication and full-stack integration.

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
- [ ] Frontend and backend integration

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

Backend token verification has now been implemented. Frontend handling of real authentication API responses will be completed during full-stack integration.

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

The backend now supports JWT-based authentication for protected APIs through reusable authentication middleware.

## API Endpoints

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Verify credentials and generate a JWT | Public |
| GET | `/api/auth/profile` | Retrieve authenticated user profile | Required |

## Tech Stack

- React
- React Router
- JavaScript
- CSS
- Vite
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- dotenv
- JSON Web Tokens (JWT)

## Repository Status

Frontend authentication is complete, including global authentication state, persistent login, reusable protected routes, redirect handling and centralized logout.

Core backend authentication is also complete, including user registration, password hashing, credential verification, JWT generation, authentication middleware and protected APIs.

The frontend currently uses mock credentials and tokens independently of the backend.

The final learning stage will focus on connecting the React frontend to the Express backend and implementing complete end-to-end MERN authentication.

This repository is maintained for learning and experimentation rather than production use. It will be updated progressively as I explore and implement new authentication concepts.