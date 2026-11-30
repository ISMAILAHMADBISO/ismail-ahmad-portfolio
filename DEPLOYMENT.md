# Deployment & Operations Guide

## 1. Create a Neon PostgreSQL Database

1. Sign in to [Neon](https://neon.tech) and create a new PostgreSQL project.
2. Copy the **Pooled connection string** for `DATABASE_URL` and the **Direct connection string** for `DIRECT_URL`.

## 2. Configure Environment Variables

Copy `.env.example` to `.env` (never commit `.env` to GitHub):

```bash
cp .env.example .env
```

Set:
- `DATABASE_URL`: Neon pooled connection string
- `DIRECT_URL`: Neon direct connection string
- `RESEND_API_KEY`: API key from [Resend](https://resend.com)
- `CONTACT_EMAIL`: `iamismailahmadbiso@gmail.com`
- `APP_URL`: Your production domain (e.g. `https://ismailahmad.dev`)

## 3. Initialize Schema & Seed Data

If using Prisma CLI with `prisma/schema.prisma`:

```bash
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
```

Note: The Express backend (`server/db.ts`) also runs idempotent `CREATE TABLE IF NOT EXISTS` and project seeding automatically on startup when `DATABASE_URL` is configured.

## 4. Local Development

```bash
npm install
npm run dev
```

The full-stack server runs on `http://localhost:3000`.

## 5. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/ISMAILAHMADBISO/<repo-name>.git
git push -u origin main
```

## 6. Deploy & Custom Domain

1. Import the GitHub repository into your hosting provider (Vercel, Cloud Run, or Node host).
2. Add `DATABASE_URL`, `DIRECT_URL`, `RESEND_API_KEY`, `CONTACT_EMAIL`, and `APP_URL` in Project Settings -> Environment Variables.
3. Build command: `npm run build` | Start command: `npm run start`.
4. Add your custom domain in the hosting dashboard and configure the `A` / `CNAME` DNS records provided.
