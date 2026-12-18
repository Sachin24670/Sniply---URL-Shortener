# 🔗 Sniply - URL Shortener

> A modern, fast, and secure URL shortening service built with React, Node.js, and MongoDB.

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](#)
[![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)](#)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](#)
[![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](#)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [Screenshots](#-screenshots)
- [Installation](#-installation)
- [Environment Variables](#-environment-variables)
- [Running Locally](#-running-locally)
- [API Documentation](#-api-documentation)
- [Authentication Flow](#-authentication-flow)
- [Database](#-database)
- [Project Architecture](#-project-architecture)
- [Deployment](#-deployment)
- [Performance](#-performance)
- [Security](#-security)
- [Error Handling](#-error-handling)
- [Testing](#-testing)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Author](#-author)

---

## 🎯 Overview

**Sniply** is a full-stack URL shortening application designed to transform long, cumbersome links into clean, trackable short URLs.

It provides users with a seamless experience to manage their links, offering an authenticated dashboard to track link performance (clicks) and history. The project exists to demonstrate a production-ready implementation of a modern web application with a focus on clean aesthetics, responsive design, and secure authentication flows.

**Intended Users:** Developers, marketers, and anyone needing a reliable, self-hosted URL management tool.

---

## ✨ Features

### Authentication

- User Registration (First Name, Last Name, Email, Password)
- Secure Login / Logout
- JWT-based authentication using `httpOnly` cookies
- Protected Routes (Frontend & Backend)

### URL Management

- Create tracking-enabled short URLs (with `http`/`https` validation)
- Seamless Redirects to original long URLs with Redis read-through caching and graceful MongoDB fallback
- Click Analytics (tracking total clicks per link in MongoDB and Redis)

### Dashboard

- View all shortened URLs tied to the authenticated user with pagination
- 1-Click "Copy to Clipboard" functionality
- Edit destination URL and Delete short links with automatic Redis cache invalidation/refresh

### Developer Experience

- Fast builds using Vite
- Centralized global state with Zustand
- Toast notifications using Sonner

---

## 🏗 Architecture

The application follows a standard Client-Server architecture. The frontend is a Single Page Application (SPA) built with React that communicates with a Node/Express RESTful API. State is managed via Zustand, and data is persisted in a MongoDB database.

```mermaid
graph TD
    Browser[Web Browser] --> |HTTP Requests| React[React Frontend Vite]
    React --> |REST API / JSON| Express[Express Backend Node.js]
    Express --> |Mongoose ORM| MongoDB[(MongoDB Atlas/Local)]
    Express --> |ioredis Cache| Redis[(Redis Cache)]
    
    subgraph Frontend [Frontend Client]
        React
        Zustand[Zustand State]
    end
    
    subgraph Backend [Backend API]
        Express
        Controllers[Controllers]
        Services[Services]
        JWT[JWT Authentication]
    end
    
    Express --> Controllers
    Controllers --> Services
    Controllers --> JWT
```

---

## 🛠 Tech Stack

| Domain | Technologies |
|---|---|
| **Frontend** | React 19, Vite, Tailwind CSS, Zustand, React Router DOM, Sonner, Lucide React |
| **Backend** | Node.js, Express.js, cookie-parser, cors |
| **Database & Cache** | MongoDB, Mongoose, Redis (`ioredis`) |
| **Authentication** | JSON Web Tokens (JWT), bcrypt |
| **Tooling** | ESLint, nodemon, Node.js Test Runner |

---

## 📂 Folder Structure

```text
e:/Projects/URL_Shortner/
├── BACKEND/
│   ├── src/
│   │   ├── config/          # Database configuration (mongo.config.js)
│   │   ├── controller/      # Route controllers (auth, short_url)
│   │   ├── middleware/      # Custom middleware (protectRoute, error handlers)
│   │   ├── models/          # Mongoose schemas (User, shortUrl)
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Business logic for URL creation
│   │   └── utils/           # Utility functions (generateToken, errorHandler)
│   ├── .env                 # Environment variables
│   ├── app.js               # Express application entry point
│   └── package.json
│
├── FRONTEND/
│   ├── src/
│   │   ├── api/             # API configuration (Axios instances)
│   │   ├── assets/          # Static assets and illustrations
│   │   ├── components/      # Reusable React components (Navbar, UI elements)
│   │   ├── context/         # React Context providers
│   │   ├── lib/             # Utility libraries
│   │   ├── pages/           # Page components (Auth, HomePage, LandingPage, ProfilePage)
│   │   ├── routes/          # Route configuration
│   │   ├── store/           # Zustand state stores (useAuthStore.js)
│   │   ├── utils/           # Helper functions
│   │   ├── App.jsx          # Root React component
│   │   └── main.jsx         # React DOM entry point
│   ├── index.html           # HTML template
│   ├── vite.config.js       # Vite bundler configuration
│   └── package.json
└── README.md                # Project documentation
```

---

## 📸 Screenshots

| Dashboard | Authentication |
|:----------:|:--------------:|
| ![Profile](docs/profile.png) | ![Authentication](docs/login.png) |

| Create Short URL | Landing Page |
|:----------------:|:------------:|
| ![Create Short URL](docs/create-url.png) | ![Landing Page](docs/landing.png) |

---

## 🚀 Installation

### Prerequisites

- Node.js (v18+ recommended)
- MongoDB (Local instance or Atlas Cluster)

### Clone the Repository

```bash
git clone https://github.com/yourusername/url-shortener.git
cd url-shortener
```

### Install Dependencies

**Backend**

```bash
cd BACKEND
npm install
```

**Frontend**

```bash
cd ../FRONTEND
npm install
```

---

## 🔐 Environment Variables

Create a `.env` file in the `BACKEND` directory and a `.env` file in the `FRONTEND` directory.

### Backend (`BACKEND/.env.example`)

```env
# Database Connection
MONGO_URL=

# Application URLs
APP_URL=
ORIGIN_URL=

# Security
JWT_SECRET=
```

### Frontend (`FRONTEND/.env.example`)

```env
# Backend API URL
VITE_SERVER_URL=
VITE_APP_URL=
```

*(Never commit actual `.env` files containing secrets to version control).*

---

## 🏃 Running Locally

To run the application in development mode:

**1. Start the MongoDB Service**
Ensure your local MongoDB instance is running, or that you have provided a valid MongoDB Atlas URI in your `.env`.

**2. Start the Backend Server**

```bash
cd BACKEND
npm run dev
# Server will run on http://localhost:5000
```

**3. Start the Frontend Development Server**

```bash
cd FRONTEND
npm run dev
# Vite will typically run on http://localhost:5173
```

---

## 🔌 API Documentation

### Authentication Routes

| Method | Route | Description | Auth Required | Status Codes |
|---|---|---|:---:|---|
| POST | `/auth/signup` | Register a new user | No | 201 Created, 400 Bad Request, 500 Error |
| POST | `/auth/login` | Authenticate user & set cookie | No | 200 OK, 400 Bad Request |
| POST | `/auth/logout` | Clear auth cookie | No | 200 OK, 400 Error |
| GET | `/auth/check` | Validate current session/cookie | Yes | 200 OK, 500 Error |

### URL Routes

| Method | Route | Description | Auth Required | Status Codes |
|---|---|---|:---:|---|
| POST | `/api/create` | Create a new short URL | Yes | 201 Created, 400 Bad Request, 500 Error |
| GET | `/api/create/user`| Get all URLs for the logged-in user | Yes | 200 OK, 500 Error |
| PATCH | `/api/create/:id` | Update destination URL for an owned link | Yes | 200 OK, 400 Bad Request, 404 Not Found |
| DELETE | `/api/create/:id` | Delete an owned short URL | Yes | 200 OK, 404 Not Found, 500 Error |
| GET | `/:id` | Redirect to the original full URL | No | 302 Redirect, 404 Not Found |

---

## 🛡 Authentication Flow

1. **Signup/Login**: The user provides credentials. The backend verifies/creates the user and generates a JSON Web Token (JWT).
2. **Cookies**: The JWT is signed and sent back to the client inside a secure, `httpOnly` cookie. This prevents XSS attacks from accessing the token.
3. **Protected Routes**: When the frontend requests a protected endpoint (like `/api/create`), the browser automatically includes the cookie. The `protectRoute` middleware validates the token.
4. **State**: The frontend uses Zustand (`useAuthStore`) to hit the `/auth/check` endpoint on initial load to determine if a valid session exists.
5. **Logout**: The `/auth/logout` endpoint clears the cookie, destroying the session.

---

## 🗄 Database

The application uses **MongoDB** with the following primary collections defined via Mongoose models:

### `User` Collection

- `firstName` (String)
- `lastName` (String)
- `email` (String)
- `password` (String, Hashed)

### `shortUrl` Collection

- `full_url` (String)
- `short_url` (String, Indexed, Unique) - Generated using `nanoid`
- `clicks` (Number, Default: 0)
- `user` (ObjectId, Ref: 'User') - Establishes a one-to-many relationship between Users and URLs.

---

## 🏗 Project Architecture

- **Frontend Architecture**: Built with Vite and React. Routing is handled by React Router DOM. Styling is achieved using Tailwind CSS for utility-first styling.
- **Backend Architecture**: Node.js and Express.js REST API.
- **State Management**: Handled primarily via Zustand (`useAuthStore`) for global authentication state, and local React state (`useState`) for individual page data.
- **API Layer**: Axios is configured to pass credentials automatically with requests to the backend.
- **Middleware**: Custom `protectRoute` validates JWT tokens on private API requests. A global error handler catches and normalizes API errors.
- **Services**: The `/services` folder abstracts database logic (like generating nanoids and interacting with Mongoose) out of the controllers to keep them slim.
- **Controllers**: Coordinate data from the Services layer and manage the HTTP response.
- **Models**: Mongoose Object Data Modeling defines the application's strict schemas.

---

## 🚀 Deployment

### Frontend

The Vite React application can be built using `npm run build` resulting in a highly optimized static bundle in the `/dist` directory. This can be easily deployed to Vercel, Netlify, or Cloudflare Pages.
Environment Variables needed: `VITE_SERVER_URL`, `VITE_APP_URL`.

### Backend

The Node/Express backend should be deployed to a platform like Render, Railway, or Heroku.
Environment Variables needed: `MONGO_URL`, `APP_URL`, `ORIGIN_URL`, `JWT_SECRET`.

### Database

MongoDB Atlas is recommended for production. Simply provide the Atlas connection string in the `MONGO_URL` environment variable.

### Cache (Optional)

Redis is used via `ioredis` for read-through short URL caching (`REDIS_URL` optional, defaults to `127.0.0.1:6379`). If Redis is unavailable, requests automatically fall back to MongoDB.

---

## ⚡ Performance

- **Database Indexing**: The `short_url` field in the database is explicitly indexed to ensure fast lookup performance when redirecting users.
- **Optimized Rendering**: Vite provides highly optimized bundle splitting for the frontend.

---

## 🔒 Security

The following security measures are implemented:

- **Password Hashing**: Passwords are salted and hashed using `bcrypt` before storage.
- **JWT & HTTP-Only Cookies**: Tokens are stored in cookies that cannot be accessed via JavaScript, mitigating XSS risks.
- **CORS Protection**: Cross-Origin Resource Sharing is configured to only allow requests from the specific frontend origin (`ORIGIN_URL`).

*(Note: Rate limiting, Helmet headers, and CSRF protection are not currently implemented and are recommended for future hardening).*

---

## 🛑 Error Handling

- **Backend Handling**: A centralized `errorHandler.js` middleware is used to capture and format errors uniformly before sending them to the client. Controllers use standard `try/catch` blocks to pass errors along or return specific HTTP status codes (400 for validation errors, 500 for server errors).
- **Frontend Notifications**: The Axios configurations catch error responses, and user-friendly notifications are displayed using the `sonner` toast library.
- **Validation**: Manual input validation occurs within controllers before database operations are executed.

---

## 🧪 Testing

Backend unit tests use the built-in Node.js test runner (`node --test`):

```bash
cd BACKEND
npm test
```

---

## 🗺 Roadmap

- [x] User Authentication (Signup / Login)
- [x] Generate tracking-enabled short URLs
- [x] Dashboard to view created links and click statistics
- [x] Implement Backend & Frontend logic for Deleting and Editing URLs
- [x] Redis read-through caching with MongoDB fallback
- [x] Automated backend unit tests (`node --test`)
- [ ] Add Custom URL aliases (e.g., `snip.ly/my-custom-name`)
- [ ] Implement advanced analytics (Browser, Location, Referrer)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository.
2. **Create a Branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**.

### Code Style

- Use ES6+ syntax and standard module imports (`type: "module"`).
- Ensure components are functional and utilize hooks.
- Follow Tailwind CSS best practices for styling.

---

## 📄 License

This project is licensed under the **ISC License**.

---

## 👤 Author

**Maintainer** - Project created and maintained by the repository owner.

---
