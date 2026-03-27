# Codeigniter application - Final Submission

Codeigniter application is a teacher and user management web app built with React, TypeScript, Tailwind CSS, and Supabase.

## Submission Deliverables

- Source code in this Git repository.
- Database migration files in `supabase/migrations/`.
- Database export files in `database-export/`.

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- Supabase (Auth + PostgreSQL)

## Core Features

- Register / login / logout flow
- Teacher profile creation during signup
- Dashboard with profile and stats
- Users listing (search + pagination)
- Teachers listing (search + pagination)
- Protected routes and Supabase-based access control

## Folder Structure

```text
project/
	src/
		components/
		contexts/
		lib/
		pages/
	supabase/
		migrations/
	database-export/
```

## How To Run (Step-by-Step)

1. Clone the repository.

```bash
git clone <your-public-repo-url>
cd project
```

2. Install dependencies.

```bash
npm install
```

3. Create environment file.

```bash
cp .env.example .env
```

4. Set your Supabase values in `.env`.

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

5. Apply database SQL in your Supabase SQL editor.

- Option A: run migrations from `supabase/migrations/` in timestamp order.
- Option B: run `database-export/schema.sql` directly.

6. Start development server.

```bash
npm run dev
```

Open: `http://localhost:5173`

## Validation Commands

```bash
npm run typecheck
npm run lint
npm run build
```

## Production Build

```bash
npm run build
npm run preview
```

## Route Map

- `/login` - public
- `/register` - public
- `/dashboard` - protected
- `/users` - protected
- `/teachers` - protected

## Notes For Evaluator

- Database export files are included in `database-export/`.
- UI has been intentionally redesigned with a custom visual identity, responsive layouts, and motion.
