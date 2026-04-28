# Contributing to BuenoBanque

Thank you for your interest in contributing! Please read this guide before opening a PR.

## Development Setup

1. **Clone & install**
   ```bash
   git clone https://github.com/RudyDupuis/buenosBank.git
   cd buenosBank
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Edit .env and set JWT_SECRET to a long random string
   ```

3. **Set up the database**
   ```bash
   npm run db:migrate   # run Prisma migrations
   npm run db:generate  # generate Prisma client
   ```

4. **Start the dev server**
   ```bash
   npm run dev
   ```

## Branch Naming

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feature/<short-desc>` | `feature/user-dashboard` |
| Bug fix | `fix/<short-desc>` | `fix/balance-calculation` |
| Chore | `chore/<short-desc>` | `chore/update-deps` |

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add consume-bueno endpoint
fix: correct JWT expiry handling
chore: upgrade prisma to 5.11
docs: update setup instructions
```

## Pull Request Workflow

1. Branch off `main`
2. Make focused, atomic commits
3. Open a PR using the repository template
4. A reviewer will be assigned — address all comments before merging
5. PRs are squash-merged into `main`

## Code Style

- **TypeScript strict mode** — no `any`, no `!` non-null assertions without justification
- Use Nuxt composables and server utilities — avoid raw `fetch` on the client
- Validate all inputs server-side (throw `createError` with appropriate status codes)
- Hash passwords with **bcryptjs** — never store plain text
- Never commit secrets or `.env` files

## Project Structure

```
buenosBank/
├── app/
│   ├── components/   # Reusable Vue components
│   ├── composables/  # Client-side composables (useAuth, etc.)
│   ├── layouts/      # Nuxt layouts
│   └── pages/        # File-based routing
├── prisma/
│   └── schema.prisma # Database schema
├── server/
│   ├── api/          # API route handlers
│   ├── middleware/   # Server middleware (auth guards)
│   └── utils/        # Shared server helpers (db client, JWT)
├── nuxt.config.ts
├── tailwind.config.ts
└── tsconfig.json
```
