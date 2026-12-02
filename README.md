# MyBlog

A responsive, full-stack blogging platform for creating accounts, publishing articles, and managing a personal author dashboard.

![Platform](https://img.shields.io/badge/platform-Node.js%20%7C%20MongoDB-4f46e5)
![License](https://img.shields.io/badge/license-ISC-20283a)

## Overview

MyBlog provides a complete publishing workflow:

- Register and sign in with JWT-based authentication
- Create, edit, and delete owned blog posts
- Browse all articles or filter dashboard posts by title and category
- Read full articles with author and publication details
- Use the interface on desktop, tablet, and mobile devices

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Security | bcrypt password hashing, JSON Web Tokens |
| Deployment | Render or Vercel |

## Features

- Passwords are hashed before database storage
- Protected create, edit, delete, profile, and dashboard routes
- Server-side ownership checks prevent unauthorized updates
- Input validation and clear API error responses
- Responsive navigation, forms, cards, filters, and article layouts
- Inline form feedback and accessible labels
- MongoDB health and application health endpoints

## Project Structure

```text
backend/
  middleware/       JWT authentication middleware
  models/           Mongoose schemas
  routes/           Authentication and blog APIs
  server.js         Express app and server entry point
frontend/
  *.html            Public, authentication, and author pages
  script.js         Shared application logic
  style.css         Responsive application styles
render.yaml         Render Blueprint configuration
vercel.json         Vercel deployment configuration
```

## API

| Method | Endpoint | Authentication | Purpose |
|---|---|---|---|
| `GET` | `/api/health` | No | Application health |
| `POST` | `/api/auth/register` | No | Create account |
| `POST` | `/api/auth/login` | No | Sign in |
| `GET` | `/api/auth/me` | Bearer token | Get profile |
| `GET` | `/api/blogs` | No | List articles |
| `GET` | `/api/blogs/my` | Bearer token | List owned articles |
| `GET` | `/api/blogs/:id` | No | Read an article |
| `POST` | `/api/blogs` | Bearer token | Publish an article |
| `PUT` | `/api/blogs/:id` | Bearer token | Update an article |
| `DELETE` | `/api/blogs/:id` | Bearer token | Delete an article |

## Local Setup

### Requirements

- Node.js 18 or newer
- MongoDB Community Server or MongoDB Atlas

### 1. Install dependencies

```powershell
cd backend
npm install
```

### 2. Configure environment variables

Create `backend/.env` using the included example:

```powershell
Copy-Item .env.example .env
```

```env
PORT=3000
MONGO_URL=mongodb://127.0.0.1:27017/myblog
JWT_SECRET=replace_with_a_unique_secret_of_at_least_32_characters
```

Generate a JWT secret:

```powershell
-join ((1..48) | ForEach-Object { [char](Get-Random -Minimum 33 -Maximum 126) })
```

### 3. Run the application

```powershell
npm start
```

Open `http://localhost:3000`.

## Deployment

### Render

1. Push the repository to GitHub.
2. Create a new Render Blueprint and select this repository.
3. Set `MONGO_URL` to a MongoDB Atlas connection string.
4. Render can generate `JWT_SECRET`; it may also be supplied manually.
5. Deploy. The Blueprint uses `backend` as the service root directory.

The frontend and API are served by the same Express application.

### Vercel

1. Import the repository into Vercel.
2. Add `MONGO_URL` and `JWT_SECRET` under Project Settings > Environment Variables.
3. Deploy using the included `vercel.json`.
4. Configure MongoDB Atlas Network Access for Vercel, using a restricted allowlist where possible. `MONGO_URL` must be a hosted database reachable from Vercel; a local `127.0.0.1` URI will not work in production.
5. Optionally set `CORS_ORIGINS` to a comma-separated list of allowed frontend origins.

## Production Checklist

- Never commit `.env`, database credentials, or JWT secrets
- Use a unique secret with at least 32 characters
- Restrict MongoDB Atlas IP access to trusted sources
- Enable HTTPS and monitor application logs
- Rotate credentials immediately if they are exposed

## License

ISC
