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

- [ ] User registration and password hashing
- [ ] User login and JWT
- [ ] Authentication middleware and protected APIs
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

Actual token verification and API authentication error handling will be implemented during backend integration.

## Tech Stack

**Currently using:**

- React
- React Router
- JavaScript
- CSS
- Vite

**Upcoming:**

- Node.js
- Express.js
- MongoDB and Mongoose
- bcrypt
- JSON Web Tokens (JWT)

## Repository Status

Frontend authentication is complete, including global authentication state, persistent login, reusable protected routes, redirect handling and centralized logout.

The current implementation uses mock credentials and tokens without a backend or database.

This repository is maintained for learning and experimentation rather than production use. It will be updated progressively as I explore and implement new authentication concepts.