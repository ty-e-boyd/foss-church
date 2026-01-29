# Contributing to FOSS Church

Thank you for your interest in contributing. This guide will help you get started.

## Getting Started

1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/YOUR-USERNAME/foss-church.git
   cd foss-church
   ```
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Create a branch for your work:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Running the project

```bash
pnpm dev
```

This starts both the web app (port 3000) and API (port 3001) in development mode with hot reloading.

### Before committing

```bash
pnpm lint
```

Make sure linting passes before pushing your changes.

### After schema changes

If you modify the database schema in `packages/db/src/schema/`:

```bash
pnpm db:generate   # Generate migration files
pnpm db:push       # Push changes to your dev database
```

### Useful commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development servers |
| `pnpm build` | Build all packages |
| `pnpm lint` | Run linting |
| `pnpm db:studio` | Open Drizzle Studio (database GUI) |
| `pnpm db:seed` | Seed the database with sample data |

## Pull Request Process

1. Create PRs against the `main` branch
2. Write a clear description of what your PR does and why
3. Keep PRs focused on a single feature or fix
4. Make sure lint passes
5. Update documentation if your changes affect how people use the project

### PR Title Format

Use a descriptive title that summarizes the change:
- "Add group attendance tracking"
- "Fix family member sorting on directory page"
- "Update deployment documentation"

## Code Style

### TypeScript

- Use TypeScript strict mode (already configured)
- Avoid `any` types. Use `unknown` with type guards if needed
- Prefer explicit return types on exported functions

### React Components

- Keep components small and focused
- Use composition over complex prop drilling
- Prefer server components where possible (Next.js App Router)
- Client components should be marked with `"use client"`

### General Guidelines

- Follow existing patterns in the codebase
- Write self-documenting code with clear variable and function names
- Add comments only when the "why" isn't obvious from the code
- Keep functions short and focused on one task

## Commit Messages

Use conventional commit format:

```
type: short description

Optional longer description if needed.
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, not CSS)
- `refactor`: Code changes that neither fix bugs nor add features
- `test`: Adding or updating tests
- `chore`: Maintenance tasks (dependencies, build config, etc.)

Examples:
```
feat: add group attendance tracking
fix: resolve family member sorting issue
docs: update deployment guide
chore: upgrade dependencies
```

## Project Structure

```
foss-church/
├── apps/
│   ├── web/              # Next.js frontend
│   │   ├── app/          # App Router pages and layouts
│   │   ├── components/   # React components
│   │   └── lib/          # Utilities and API client
│   └── api/              # Hono REST API
│       └── src/
│           ├── routes/   # API route handlers
│           └── middleware/
├── packages/
│   ├── db/               # Database schema and client
│   ├── ui/               # Shared UI components
│   ├── validators/       # Shared Zod schemas
│   └── config-typescript/
```

## Questions?

- Open a [GitHub Discussion](https://github.com/ty-e-boyd/foss-church/discussions) for general questions
- Open an [Issue](https://github.com/ty-e-boyd/foss-church/issues) for bugs or feature requests

We're here to help. Don't hesitate to ask if something is unclear.
