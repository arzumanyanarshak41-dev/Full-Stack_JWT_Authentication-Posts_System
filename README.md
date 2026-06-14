# Full Stack JWT Authentication & Posts System

A full-stack web application built with **React (Vite)** on the frontend and **Node.js / Express / MongoDB** on the backend.  
The project includes a complete **JWT-based authentication system**, user management, and media handling capabilities.

This project demonstrates real-world full-stack architecture with authentication, protected routes, state management, and file uploads.

---

## Overview

This application implements a secure authentication system using **JWT (Access & Refresh tokens)** and provides a scalable backend architecture with REST API design.

It also includes frontend state management using Redux Toolkit and client-side routing.

---

## Features

### Authentication

- User registration and login
- JWT Access & Refresh token system
- Protected routes (frontend + backend)
- Secure password hashing (bcryptjs)
- Cookie-based session handling (optional)

### User System

- User authentication state management
- Persistent login sessions
- Logout functionality with token invalidation

### Posts / Content System

- Create and manage posts
- Image upload support
- File storage handling with multer
- Image processing with sharp

### Frontend Features

- React 19 SPA architecture
- Redux Toolkit state management
- React Router DOM navigation
- Protected routes system
- API integration with backend

---

## Technology Stack

### Frontend

- React 19 – UI library
- Vite – build tool and dev server
- Redux Toolkit – state management
- React Redux – React integration
- React Router DOM – routing system

### Backend

- Node.js – runtime environment
- Express.js – REST API framework
- MongoDB + Mongoose – database and ODM

### Authentication & Security

- JSON Web Token (JWT) – authentication system
- bcryptjs – password hashing
- cookie-parser – HTTP cookie handling
- cors – cross-origin resource sharing

### File Handling & Media

- multer – file upload handling
- sharp – image optimization and processing

### Validation & Utilities

- joi – request validation
- dotenv – environment variables
- http-errors – HTTP error handling

### Logging & Development Tools

- morgan – HTTP request logger
- debug – debugging utility
- nodemon – backend development hot reload

---

## Project Structure

### Client

```
/client
  /src
    /components
    /pages
    /redux
    /routes
    /services
    main.jsx
    App.jsx
```

### Server

```
/server
  /controllers
  /models
  /routes
  /middleware
  /utils
  /uploads
  app.js
  server.js
```

---

## Authentication Flow

1. User registers or logs in
2. Server validates credentials
3. Server generates:
   - Access Token (short-lived)
   - Refresh Token (long-lived)
4. Client stores authentication state (Redux + cookies/localStorage)
5. Access token is sent with API requests
6. On expiration:
   - Refresh token is used to get a new access token
7. Logout invalidates refresh token

---

## API Endpoints

### Auth Routes

```
POST /auth/register
POST /auth/login
POST /auth/refresh
POST /auth/logout
```

### User Routes

```
GET /user/profile
```

### Posts Routes

```
GET /posts
POST /posts
DELETE /posts/:id
```

---

## Security Features

- Password hashing using bcryptjs
- JWT-based authentication system
- Access & Refresh token separation
- Protected routes (middleware-based)
- Request validation using Joi
- CORS protection
- Token verification on each protected request

---

## File Upload System

- Users can upload images
- Multer handles multipart/form-data
- Sharp processes and optimizes images before storage
- Files stored in `/uploads` directory

---

## Key Concepts Demonstrated

- Full-stack authentication architecture
- JWT token lifecycle management
- Secure REST API design
- Redux-based frontend state management
- Middleware-based backend structure
- File upload & image processing pipeline
- Separation of concerns (client/server)

---

## Possible Improvements

- Redis for refresh token storage
- Role-based access control (admin/user)
- Email verification system
- OAuth login (Google/GitHub)
- Rate limiting & brute-force protection
- Docker containerization
- Deployment (AWS / Render / Vercel)

---

## Author

Arshak Arzumanyan  
Full-Stack Developer (MERN Stack)

---

## Notes

This project is designed as a portfolio-level full-stack application demonstrating authentication systems, backend architecture, and frontend state management used in production-grade web applications.
