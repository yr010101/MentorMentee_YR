# MentorConnect - Global Student-Mentor Platform

## Overview

MentorConnect is a web-based platform connecting K12 students worldwide with experienced mentors for personalized learning support. The platform enables quick questions, coaching sessions, and long-term mentorship relationships across subjects including mathematics, science, languages, arts, music, coding, and study skills.

The application follows a full-stack TypeScript architecture with React frontend, Express backend, and PostgreSQL database using Drizzle ORM.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with shadcn/ui component library
- **Build Tool**: Vite with hot module replacement
- **Theme**: Light/dark mode support via CSS variables

Key pages:
- Landing page with hero, featured mentors, and subject categories
- Browse page with mentor search and filtering
- Mentor profile pages with reviews and scheduling
- Dashboard for authenticated users
- Messages and schedule management

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: RESTful JSON API under `/api/*` routes
- **Authentication**: Replit Auth integration via OpenID Connect
- **Session Management**: PostgreSQL-backed sessions with `connect-pg-simple`

The server handles:
- Mentor and subject CRUD operations
- User authentication and session management
- Message and review systems
- Session scheduling

### Data Storage
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM with Zod validation schemas
- **Schema Location**: `shared/schema.ts` for shared types between client/server
- **Auth Tables**: `user_sessions` (connect-pg-simple sessions) and `users` tables for Replit Auth

Core entities:
- Users (authentication)
- Mentors (profiles linked to users)
- Students (profiles linked to users)
- Subjects (categories like math, science, etc.)
- Sessions (scheduled mentoring appointments)
- Messages (conversations between users)
- Reviews (mentor feedback)

### Authentication
- Replit Auth handles user identity via OIDC
- Session cookies stored in PostgreSQL
- Protected routes use `isAuthenticated` middleware
- User data synced to local database on login

### Code Organization
```
client/src/          # React frontend
  components/        # UI components (shadcn + custom)
  pages/            # Route components
  hooks/            # React hooks including auth
  lib/              # Utilities and query client
server/             # Express backend
  replit_integrations/auth/  # Authentication setup
shared/             # Shared types and schemas
  schema.ts         # Drizzle database schema
  models/auth.ts    # Auth-related models
```

## External Dependencies

### Database
- PostgreSQL via `DATABASE_URL` environment variable
- Drizzle Kit for schema migrations (`npm run db:push`)

### Authentication
- Replit Auth (OpenID Connect)
- Requires `ISSUER_URL`, `REPL_ID`, and `SESSION_SECRET` environment variables

### UI Components
- shadcn/ui built on Radix UI primitives
- Lucide React for icons
- date-fns for date formatting

### Build & Development
- Vite for frontend bundling
- esbuild for server bundling in production
- TypeScript for type safety across full stack