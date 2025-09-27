# Fullstack React + Express + Prisma (Postgres)

This archive contains a fullstack scaffold with a beautified Tailwind UI.

## Quick start

1. Backend

```bash
cd server
cp .env.example .env
# edit .env to set DATABASE_URL and JWT_SECRET
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

2. Frontend

```bash
cd ../client
npm install
npm run dev
```

Server defaults to http://localhost:4000 and client to http://localhost:5173
