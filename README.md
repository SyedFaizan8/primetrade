# 📘 Fullstack Project

This project is a fullstack web app built with **React.js frontend** and **Express.js backend**, using **Prisma ORM** with **PostgreSQL**. It includes authentication, user dashboard, CRUD operations, and responsive UI with **Tailwind CSS**.

---

## 🏗️ Tech Stack

- **Frontend:** React.js, Tailwind CSS, React Router, react-hook-form, Zod
- **Backend:** Node.js, Express.js, TypeScript, Prisma ORM
- **Database:** PostgreSQL
- **Authentication:** JWT, HttpOnly Cookies
- **Utilities:** bcrypt (password hashing), axios, dotenv

---

## ⚙️ Backend Setup

1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up PostgreSQL and add the connection URL in `.env`:
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
   JWT_SECRET="your_jwt_secret_here"
   ```
4. Run Prisma migrations:
   ```bash
   npx prisma migrate dev
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
6. API will be available at `http://localhost:4000` (or your configured port).

---

## 🎨 Frontend Setup

1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
4. Access the app at:
   ```
   http://localhost:5173
   ```

---

## 🔐 Authentication & Routes

- JWT authentication with HttpOnly cookies
- **Protected routes:** `/dashboard`, `/profile`
- **Public routes:** `/login`, `/register`
- Users cannot access login/register if already logged in.
- Passwords are hashed with **bcrypt**.

---

## 📝 Features

### Frontend

- Responsive UI using Tailwind CSS
- Login & Registration forms with validation (client + server side)
- Dashboard displaying user profile and CRUD operations
- Search & filter UI
- Logout flow

### Backend

- Lightweight Express.js server
- CRUD API for a sample entity (`posts`, `tasks`, or `notes`)
- Prisma ORM for database interactions
- Error handling and validation
- Scalable, modular code structure

---

## 💾 Database

### Prisma schema example:

```prisma
model User {
  id        String   @id @default(cuid())
  name      String
  email     String   @unique
  password  String
  posts     Post[]
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Post {
  id        String   @id @default(cuid())
  title     String
  content   String?
  author    User     @relation(fields: [authorId], references: [id])
  authorId  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## ⚡ Notes

- All routes include server-side validation
- JWT tokens are used for authentication
- Prisma generates client in `src/generated/prisma`
- UI uses modern card-based and gradient components for visual appeal
- Login & register pages are protected from already logged-in users

---

## 📝 API Endpoints

### Auth

| Method | Endpoint       | Description              | Body / Params             |
| ------ | -------------- | ------------------------ | ------------------------- |
| POST   | /auth/register | Register new user        | { name, email, password } |
| POST   | /auth/login    | Login user               | { email, password }       |
| POST   | /auth/logout   | Logout user              | None                      |
| GET    | /auth/profile  | Get current user profile | JWT cookie required       |

### Posts (Sample Entity)

| Method | Endpoint   | Description    | Body / Params                  |
| ------ | ---------- | -------------- | ------------------------------ |
| GET    | /posts     | Get all posts  | Optional query: search, filter |
| GET    | /posts/:id | Get post by ID | Path param: id                 |
| POST   | /posts     | Create post    | { title, content }             |
| PUT    | /posts/:id | Update post    | { title?, content? }           |
| DELETE | /posts/:id | Delete post    | Path param: id                 |

**Notes:**

- All POST/PUT requests require `Content-Type: application/json`.
- All protected routes require JWT authentication in cookie.

---

# Scaling Frontend-Backend Integration

## Frontend:

- Use code splitting and lazy loading for pages.

- Serve frontend via CDN or edge networks (Vercel, Netlify).

- Enable caching of static assets and API responses.

## Backend:

- Deploy behind load balancers (AWS ELB, Nginx).

- Horizontal scaling: multiple backend instances using PM2, Docker, or Kubernetes.

- Cache frequently accessed data with Redis.

API Integration:

- Keep REST endpoints versioned (/api/v1/...).

- Implement rate limiting and throttling.

- Use JWT or OAuth for stateless authentication.

- Monitor APIs using Prometheus/Grafana or similar.

CI/CD:

- Automate deployment with GitHub Actions, Vercel, or AWS CodePipeline.

- Run automated tests (unit, integration) before deployment.

Security:

- Use HTTPS everywhere.

- Sanitize inputs to prevent XSS / SQL injection.

- Store secrets securely (AWS Secrets Manager, Vault).

## 🏁 Run the Project

```bash
# Backend
cd backend
npm install
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

Visit [http://localhost:5173](http://localhost:3000) to start using the app.
