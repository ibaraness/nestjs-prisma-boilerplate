# NestJS Backend Template

A reusable NestJS boilerplate with production-ready defaults for building new backend services.

## Stack

| Tool | Purpose |
|------|---------|
| [NestJS](https://nestjs.com/) | Application framework |
| [Prisma](https://www.prisma.io/) | ORM & database toolkit |
| [MySQL](https://www.mysql.com/) | Database |
| [Better Auth](https://www.better-auth.com/) | Authentication |
| [Swagger](https://swagger.io/) | API documentation |
| [Helmet](https://helmetjs.github.io/) | Security headers |
| [Throttler](https://docs.nestjs.com/security/rate-limiting) | Rate limiting |
| [Pino](https://getpino.io/) | Structured logging |
| [Class Validator](https://github.com/typestack/class-validator) | DTO validation |

## Quick Start

### 1. Clone and install

```bash
git clone <your-repo-url> my-new-backend
cd my-new-backend
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Update `.env` with your MySQL connection string and secrets:

```env
DATABASE_URL="mysql://root:password@localhost:3306/nestjs_template"
BETTER_AUTH_SECRET="<run: openssl rand -base64 32>"
BETTER_AUTH_URL=http://localhost:3000
```

### 3. Start MySQL

If you don't already have MySQL running, use the included Docker Compose file:

```bash
docker compose up -d
```

Or connect to your existing MySQL container by updating `DATABASE_URL`.

### 4. Run database migrations

```bash
npm run prisma:migrate
```

> **Note:** This template uses Prisma 7, which requires the `@prisma/adapter-mariadb` driver adapter for MySQL connections. This is already configured in `src/prisma/`.

### 5. Start the server

```bash
npm run start:dev
```

- API: http://localhost:3000
- Swagger docs: http://localhost:3000/api/docs
- Better Auth routes: http://localhost:3000/api/auth/*

## Project Structure

```
src/
├── auth/           # Better Auth configuration
├── common/dto/     # Shared DTOs (pagination, etc.)
├── config/         # Environment validation
├── health/         # Health check endpoint
├── prisma/         # Prisma service & client
├── users/          # Example protected route
├── app.module.ts   # Root module
└── main.ts         # Bootstrap (Swagger, Helmet, Pino, etc.)
prisma/
└── schema.prisma   # Database schema (includes Better Auth models)
```

## Authentication

Better Auth is integrated via [`@thallesp/nestjs-better-auth`](https://github.com/ThallesP/nestjs-better-auth).

- All routes are **protected by default**
- Use `@AllowAnonymous()` for public routes
- Use `@OptionalAuth()` for routes where auth is optional
- Use `@Session()` to access the current user session

### Example: public route

```typescript
@Get('public')
@AllowAnonymous()
getPublic() {
  return { message: 'No auth required' };
}
```

### Example: protected route

```typescript
@Get('me')
getProfile(@Session() session: UserSession) {
  return { user: session.user };
}
```

### Auth API endpoints

Better Auth exposes standard endpoints under `/api/auth`, including:

- `POST /api/auth/sign-up/email` — Register with email/password
- `POST /api/auth/sign-in/email` — Sign in
- `POST /api/auth/sign-out` — Sign out
- `GET /api/auth/get-session` — Get current session

## Scripts

| Command | Description |
|---------|-------------|
| `npm run start:dev` | Start in watch mode |
| `npm run build` | Build for production |
| `npm run start:prod` | Run production build |
| `npm run prisma:generate` | Generate Prisma client |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:studio` | Open Prisma Studio |
| `npm run lint` | Lint and fix |
| `npm run test` | Run unit tests |

## Using as a Template

1. Copy this repository (or use GitHub's "Use this template")
2. Rename the project in `package.json`
3. Update `BETTER_AUTH_URL` and `CORS_ORIGIN` for your frontend
4. Add your domain modules under `src/`
5. Extend `prisma/schema.prisma` with your models

## Environment Variables

See [`.env.example`](.env.example) for all available configuration options.
