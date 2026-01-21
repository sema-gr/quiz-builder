# Quiz Builder

This repository contains both the **frontend** and **backend** parts of the Quiz Builder application.

- **Frontend:** Next.js application written in TypeScript for the user interface.
- **Backend:** Node.js (Express.js) API written in TypeScript using Prisma with SQLite as the database.

---

## Getting Started

### Frontend

First, navigate to the frontend directory and start the development server:

```bash
cd frontend
npm install
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the frontend.

You can start editing the frontend pages under the `pages` directory. The app will automatically reload on changes.

### Backend

In another terminal, navigate to the backend directory and start the server:

```bash
cd backend
npm install
npm run prisma:generate
npm run dev
# or
yarn dev
# or
pnpm dev
```

The backend API server will run on [http://localhost:3001](http://localhost:3001) (or configured port).

---

## Environment Variables

Both frontend and backend require environment variables for proper configuration.

Create `.env` files in both directories:

- Frontend `.env.local` example:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

- Backend `.env` example:

```env
DATABASE_URL="file:./dev.db"
PORT=3001
```

---

## Project Structure

### Frontend

- `pages/` - React pages (Next.js routing)
- `styles/` - CSS modules for styling
- `services/api.ts` - Functions to interact with backend API
- `types.ts` - Shared TypeScript types/interfaces

### Backend

- `src/`
  - `quizzesApp/` - Quiz-related routes, controllers, services, repositories
  - `prismaClient.ts` - Prisma client initialization
  - `index.ts` - Server entry point
- `prisma/` - Prisma schema and migrations

---

## Features

- Create quizzes with multiple question types (`boolean`, `input`, `checkbox`)
- List all quizzes with question counts
- View quiz details with all questions and correct answers
- Delete quizzes
- RESTful API built with Express.js and TypeScript
- Database handled by Prisma ORM with SQLite

---

## Scripts

### Frontend

```bash
npm run dev       # Run dev server
npm run build     # Build production version
npm run start     # Run production server
npm run lint      # Run ESLint checks
npm run lint:fix  # Fix lint issues
npm run format    # Format code with Prettier
```

### Backend

```bash
npm run dev       # Run dev server with hot reload
npm run lint      # Run ESLint checks
npm run lint:fix  # Fix lint issues
npm run format    # Format code with Prettier
npm run migrate   # Run Prisma migrations
npm run generate  # Generate Prisma client
```

---

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [SQLite Documentation](https://sqlite.org/docs.html)

---

## Deployment

- The frontend can be deployed on Vercel or any other static hosting service that supports Next.js.
- The backend can be deployed on platforms supporting Node.js (Heroku, DigitalOcean, AWS, etc.)
- Make sure to configure environment variables properly during deployment.
