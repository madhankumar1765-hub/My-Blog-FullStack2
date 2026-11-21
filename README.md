# MyBlog - Full Stack Blog Application

MyBlog is a responsive full-stack blogging platform where users can register, sign in, publish posts, manage their dashboard, and read articles.

## Features

- Secure registration and login with JWT authentication
- Password hashing with bcrypt
- Create, read, update, and delete blog posts
- Category filtering and title search
- Protected author dashboard
- Responsive desktop and mobile interface
- MongoDB data persistence
- Health check endpoint

## Technology Stack

- **Frontend:** HTML5, CSS3, vanilla JavaScript
- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens, bcrypt
- **Deployment:** Render or Vercel

## Project Structure

```text
backend/
  middleware/       Authentication middleware
  models/           Mongoose user and blog models
  routes/           Auth and blog API routes
  server.js         Express application and server entry point
frontend/
  index.html        Public blog feed
  dashboard.html    Authenticated author dashboard
  *.html            Login, registration, editor, and details pages
  script.js         Shared application logic
  style.css         Responsive application styles
render.yaml         Render deployment configuration
vercel.json         Vercel deployment configuration
```

## API Reference

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/api/health` | No | Check server status |
| POST | `/api/auth/register` | No | Create an account |
| POST | `/api/auth/login` | No | Sign in and receive a token |
| GET | `/api/auth/me` | Bearer token | Get the current user |
| GET | `/api/blogs` | No | List all blogs |
| GET | `/api/blogs/my` | Bearer token | List the user's blogs |
| GET | `/api/blogs/:id` | No | Get a single blog |
| POST | `/api/blogs` | Bearer token | Create a blog |
| PUT | `/api/blogs/:id` | Bearer token | Update an owned blog |
| DELETE | `/api/blogs/:id` | Bearer token | Delete an owned blog |

## Local Development

### Prerequisites

- Node.js 18 or newer
- MongoDB (local instance or MongoDB Atlas)

### Setup

1. Install backend dependencies:

```bash
cd backend
npm install
```

2. Copy the environment template:

```bash
cp .env.example .env
```

On Windows PowerShell, copy it with:

```powershell
Copy-Item .env.example .env
```

3. Configure `.env`:

```env
PORT=3000
MONGO_URL=mongodb://127.0.0.1:27017/myblog
JWT_SECRET=replace-with-at-least-32-random-characters
```

Generate a strong secret in PowerShell:

```powershell
[Convert]::ToBase64String((1..48 | ForEach-Object { Get-Random -Maximum 256 }))
```

4. Start the server:

```bash
npm start
```

5. Open `http://localhost:3000`.

## Render Deployment

1. Push this repository to GitHub.
2. In Render, create a new **Blueprint** and select the repository.
3. Set `MONGO_URL` to a MongoDB Atlas connection string.
4. Let Render generate `JWT_SECRET`, or set a custom secret of at least 32 characters.
5. Deploy; Render uses `render.yaml` automatically.

The application is served through Express, so the frontend and API use the same deployed URL.

## Vercel Deployment

1. Import the repository in Vercel.
2. Add `MONGO_URL` and `JWT_SECRET` in **Project Settings > Environment Variables**.
3. Deploy with the included `vercel.json` configuration.
4. For MongoDB Atlas, allow connections from Vercel or add `0.0.0.0/0` to the Atlas network access list if appropriate.

## Production Notes

- Never commit `.env` or database credentials.
- Use HTTPS and a strong, unique JWT secret in production.
- Restrict MongoDB Atlas network access when possible.
- Rotate credentials if they are accidentally exposed.

## License

ISC
