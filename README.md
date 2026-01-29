# FOSS Church

Free, open-source church management software.

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![GitHub stars](https://img.shields.io/github/stars/ty-e-boyd/foss-church?style=social)](https://github.com/ty-e-boyd/foss-church)

## What is this?

FOSS Church is modern church management software built for self-hosting. It handles the core needs of church administration: people directory, family relationships, small groups, ministry teams, and member tracking.

Built with Next.js, Hono, PostgreSQL, and Clerk authentication.

This is a self-hosted alternative to expensive SaaS solutions like Planning Center, Breeze, and Realm that often cost $200-500+/month. With FOSS Church, you pay only for hosting (typically $5-20/month on Railway or similar platforms).

## Features

- People directory with contact information and membership tracking
- Family relationships and household management
- Small groups and ministry team management
- Member, regular attendee, and visitor tracking
- Multi-tenant architecture (one install can serve multiple churches)
- Modern, clean UI with a warm, approachable design
- Role-based access control

**Coming soon:**
- Check-in system for events and services
- Giving and donation tracking
- Email and SMS communications
- Room and facility booking
- Volunteer scheduling

## Quick Start

```bash
git clone https://github.com/ty-e-boyd/foss-church.git
cd foss-church
pnpm install
cp .env.example .env
# Edit .env with your database URL and Clerk keys
pnpm db:push
pnpm db:seed
pnpm dev
```

The web app runs at `http://localhost:3000` and the API at `http://localhost:3001`.

### Prerequisites

- Node.js 20+
- pnpm 9.15+
- PostgreSQL database
- Clerk account (free tier works for development)

## Deployment

FOSS Church is designed for easy deployment on [Railway](https://railway.app), but it runs anywhere that supports Node.js and PostgreSQL.

Railway deployment guide coming soon.

For other platforms, you need:
- A PostgreSQL database
- Two Node.js services (web frontend on port 3000, API on port 3001)
- Environment variables configured per `.env.example`

## Tech Stack

| Layer | Technology |
|-------|------------|
| Monorepo | [Turborepo](https://turbo.build) |
| Frontend | [Next.js 15](https://nextjs.org) with App Router |
| API | [Hono](https://hono.dev) |
| Database | [PostgreSQL](https://postgresql.org) + [Drizzle ORM](https://orm.drizzle.team) |
| Auth | [Clerk](https://clerk.com) |
| UI | [shadcn/ui](https://ui.shadcn.com) + [Tailwind CSS](https://tailwindcss.com) |
| Validation | [Zod](https://zod.dev) |

## Project Structure

```
foss-church/
├── apps/
│   ├── web/              # Next.js frontend
│   └── api/              # Hono REST API
├── packages/
│   ├── db/               # Drizzle schema and database client
│   ├── ui/               # Shared UI components (shadcn/ui)
│   ├── validators/       # Shared Zod schemas
│   └── config-typescript/ # Shared TypeScript configs
├── turbo.json
└── package.json
```

## Contributing

We welcome contributions. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

Whether it's fixing bugs, adding features, improving documentation, or suggesting ideas, your help makes FOSS Church better for churches everywhere.

## License

MIT License. See [LICENSE](LICENSE) for details.

You're free to use, modify, and distribute this software. We just ask that you include the license notice.
