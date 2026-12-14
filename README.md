# SIDA Club Website

A full-stack website for the Student Independent Designers and Artists (SIDA) club.

The project provides public club pages, member profiles, work submission and moderation, commission requests, account invitations, password recovery, and leadership management tools.

## Features

### Public

- Club homepage
- Artist/member directory and profiles
- Discover approved artwork
- Commission request submission
- Member login
- Account setup and password reset

### Members

- Personal dashboard
- Profile editing
- Artwork submission
- Submission status tracking
- Review notes
- Assigned commission viewing
- Password change requests

### Leadership

- Member invitations and account management
- Work approval and denial
- Artwork moderation history
- Commission management
- Member assignment to commissions
- Commission status updates
- Member and leadership role management

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Plain CSS component styles

### Backend

- NestJS
- TypeScript
- Prisma ORM
- PostgreSQL
- JWT authentication
- Passport JWT
- Resend or console email delivery

## Project Structure

```text
SIDA/
├── apps/
│   ├── api/                 # NestJS API
│   │   ├── prisma/          # Database schema and migrations
│   │   └── src/
│   │       ├── auth/        # Login, invitations, password reset
│   │       ├── commissions/ # Commission requests and assignments
│   │       ├── email/       # Email delivery
│   │       ├── members/     # Member management
│   │       ├── moderation/  # Artwork review workflow
│   │       ├── prisma/      # Database client
│   │       └── works/       # Artwork submission and discovery
│   └── web/                 # React frontend
│       └── src/
│           ├── auth/        # Authentication context and route guards
│           ├── components/  # Shared layout and artwork components
│           ├── config/      # API configuration
│           ├── pages/       # Application pages
│           └── styles/      # Global styles and design tokens
├── docker-compose.yml       # Local PostgreSQL database
└── README.md
```

## Prerequisites

- Node.js 20 or newer
- npm
- Docker Desktop, or a local PostgreSQL installation
- A Resend account for production email delivery

## Quick Start

### 1. Start PostgreSQL

From the repository root:

```bash
docker compose up -d
```

This starts PostgreSQL 17 on `localhost:5432` with:

- Database: `sida`
- Username: `postgres`
- Password: `password`

### 2. Configure the API

```bash
cd apps/api
npm ci
Copy-Item .env.example .env
```

Update `apps/api/.env` as needed:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/sida"
JWT_SECRET="replace-with-a-long-random-secret"
PORT=3000
WEB_ORIGIN="http://localhost:5173"

EMAIL_MODE="console"
RESEND_API_KEY=""
EMAIL_FROM=""
```

For production email delivery, set:

```env
EMAIL_MODE="resend"
RESEND_API_KEY="your-resend-api-key"
EMAIL_FROM="SIDA <noreply@example.com>"
```

`EMAIL_FROM` must use a verified sender or domain.

### 3. Initialize the database

```bash
cd apps/api
npm run prisma:generate
npm run prisma:migrate
```

### 4. Start the API

```bash
cd apps/api
npm run start:dev
```

The API is available at `http://localhost:3000/api`.

Verify it with:

```text
http://localhost:3000/api/health
```

### 5. Start the frontend

Open a second terminal:

```bash
cd apps/web
npm ci
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

### API

| Variable | Description | Default |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection string | Required |
| `JWT_SECRET` | Secret used to sign access tokens | Required |
| `PORT` | API port | `3000` |
| `WEB_ORIGIN` | Allowed frontend origin | `http://localhost:5173` |
| `EMAIL_MODE` | Email provider mode: `console` or `resend` | `console` |
| `RESEND_API_KEY` | Resend API key | Empty |
| `EMAIL_FROM` | Sender address used for email | Empty |

### Frontend

| Variable | Description | Default |
|---|---|---|
| `VITE_API_URL` | API base URL | `http://localhost:3000/api` |

Create `apps/web/.env.local` to override the API URL:

```env
VITE_API_URL=http://localhost:3000/api
```

## Available Scripts

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

### API

```bash
npm run start
npm run start:dev
npm run build
npm run prisma:generate
npm run prisma:migrate
```

## Main Application Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Homepage |
| `/discover` | Public | Browse approved artwork |
| `/members` | Public | Member directory |
| `/members/:memberId` | Public | Member profile |
| `/commission` | Public | Submit a commission request |
| `/login` | Public | Sign in |
| `/setup-account` | Public | Accept an invitation |
| `/reset-password` | Public | Reset a password |
| `/dashboard` | Authenticated | Member dashboard |
| `/leadership/moderation` | Leadership | Review artwork |
| `/leadership/commissions` | Leadership | Manage commissions |
| `/leadership/members/new` | Leadership | Invite a member |

## API Overview

| Resource | Main endpoints |
|---|---|
| Health | `GET /api/health` |
| Authentication | `POST /api/auth/login`, `GET /api/auth/me` |
| Invitations | `POST /api/auth/accept-invitation` |
| Passwords | `POST /api/auth/forgot-password`, `POST /api/auth/reset-password` |
| Members | `/api/members` |
| Works | `/api/works` |
| Moderation | `/api/moderation` |
| Commissions | `/api/commissions` |

The API uses class-validator to reject unapproved request properties and applies throttling to API requests.

## Database

Prisma manages the PostgreSQL schema and migrations.

The primary models are:

- `Member`
- `Work`
- `CommissionRequest`
- `CommissionAssignment`
- `Comment`

Stop the local database with:

```bash
docker compose down
```

Remove the database volume to reset all local data:

```bash
docker compose down -v
```

## Development Notes

- Store JWT secrets and database credentials in environment variables, never in source control.
- Use `EMAIL_MODE=console` for local account setup and password-reset testing.
- Generate a strong random `JWT_SECRET` for shared or deployed environments.
- Artwork currently uses media URL fields and thumbnail URL fields; large file uploads should use object storage instead of PostgreSQL.
- The frontend and API both run locally in separate terminals.

## Production Build

Build the frontend:

```bash
cd apps/web
npm run build
```

Build the API:

```bash
cd apps/api
npm run build
```

Deploy the database migrations before starting the API:

```bash
cd apps/api
npx prisma migrate deploy
```

## Troubleshooting

### Port already in use

Update `PORT` in `apps/api/.env`, or stop the process using port 3000.

The frontend is configured for port 5173 by default.

### Database connection fails

Confirm Docker is running:

```bash
docker compose ps
```

Then verify that `DATABASE_URL` matches the PostgreSQL container credentials.

### Invitation or password emails do not arrive

For local development, leave `EMAIL_MODE=console`. Email links and delivery details will be logged by the API.

For real email delivery, verify `RESEND_API_KEY`, `EMAIL_FROM`, and your Resend domain.
