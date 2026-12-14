# MERN Authentication Learning

This repository documents my journey of learning and implementing authentication in the MERN stack.

The objective is to understand how authentication works from the ground up, starting with frontend authentication state management and gradually moving towards secure backend authentication and full-stack integration.

## Learning Progress

### Part 1 — Frontend Authentication

- [x] Context API and global authentication state
- [x] Login flow and token handling
- [ ] Protected routes and redirects
- [ ] Logout and authentication error handling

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

The current implementation uses mock credentials and tokens to simulate frontend authentication without a backend or database.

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

This repository is maintained for learning and experimentation rather than production use. It will be updated progressively as I explore and implement new authentication concepts.