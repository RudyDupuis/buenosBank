# BuenoBanque 🍫

> Gérez vos **BuenosDollar** — la monnaie imaginaire basée sur le Kinder Bueno.

## Stack

| Layer | Technology |
|-------|-----------|
| Frontend | [Nuxt 3](https://nuxt.com) |
| Styling | [Tailwind CSS](https://tailwindcss.com) |
| ORM | [Prisma](https://www.prisma.io) |
| Database | SQLite (dev) |
| Auth | JWT + bcryptjs |

## Features

- 🔐 **Authentication** — register, login, logout with JWT sessions
- 👤 **User dashboard** — view your BuenosDollar balance and record consumption (−1 per Bueno)
- 🛡️ **Admin dashboard** — manage all accounts, credit / debit balances, view transaction history

## Quick Start

### Prerequisites

- Node.js 18+
- npm 9+

### Setup

```bash
# 1. Clone
git clone https://github.com/RudyDupuis/buenosBank.git
cd buenosBank

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env — set JWT_SECRET to a long random string

# 4. Initialise the database
npm run db:migrate
npm run db:generate

# 5. Start the dev server
npm run dev
```

The app will be available at <http://localhost:3000>.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Nuxt dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run db:migrate` | Run Prisma migrations |
| `npm run db:generate` | Regenerate Prisma client |
| `npm run db:studio` | Open Prisma Studio |

## Project Structure

```
buenosBank/
├── app/
│   ├── components/   # Reusable Vue components
│   ├── composables/  # Client-side composables (useAuth, etc.)
│   ├── layouts/      # Nuxt layouts
│   └── pages/        # File-based routing
├── prisma/
│   └── schema.prisma # Database schema (User, Transaction, Role)
├── server/
│   ├── api/          # API route handlers
│   ├── middleware/   # Server middleware (auth guards)
│   └── utils/        # Shared server helpers (db, JWT)
├── .env.example
├── nuxt.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for branch naming, commit style, and PR workflow.

## License

This project is licensed under the MIT License.