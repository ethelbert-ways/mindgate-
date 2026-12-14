# MindGate Deployment Guide

## Architecture Overview

MindGate is a Next.js App Router application with:
- **Frontend**: Next.js 16.5.1 with Turbopack
- **Database**: PostgreSQL (Neon recommended for Vercel)
- **Authentication**: Better Auth with email verification
- **Email**: Resend (or any SMTP provider)
- **AI Evaluation**: Anthropic or OpenAI via SDK
- **Phone Normalization**: libphonenumber-js

## Prerequisites

Before deployment, you need:

1. **Database**: A PostgreSQL database (Neon recommended for Vercel)
2. **Email Service**: Resend account and API key (or SMTP)
3. **AI Provider**: Anthropic or OpenAI API key
4. **Domain**: Custom domain (optional, localhost works for development)

## Vercel Deployment Steps

### Step 1: Create PostgreSQL Database

1. Sign up at [Neon.tech](https://neon.tech) (serverless PostgreSQL)
2. Create a new project and database
3. Copy the connection string (format: `postgresql://user:password@host:port/database`)
4. Whitelist Vercel's IP ranges if needed

### Step 2: Create Resend Account

1. Sign up at [resend.com](https://resend.com)
2. Add and verify your domain (or use their test domain for dev)
3. Get your API key from the dashboard
4. Set up email template for verification

### Step 3: Get AI API Keys

**Anthropic** (recommended):
1. Sign up at [console.anthropic.com](https://console.anthropic.com)
2. Create an API key
3. Recommended model: `claude-3-5-haiku-20241022`

**OpenAI**:
1. Sign up at [platform.openai.com](https://platform.openai.com)
2. Create an API key
3. Recommended model: `gpt-4o-mini`

### Step 4: Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Step 5: Configure Environment Variables

In your Vercel project settings, add:

```env
# Required
DATABASE_URL=postgresql://user:password@host:port/database
BETTER_AUTH_SECRET=<32-char-random-string>
AI_PROVIDER=anthropic
ANTHROPIC_API_KEY=sk-ant-xxxxx
OPENAI_API_KEY=sk-xxxxx
AI_MODEL=claude-3-5-haiku-20241022
RESEND_API_KEY=re_xxxxx
EMAIL_FROM=noreply@yourdomain.com
PHONE_ENCRYPTION_KEY=<32-char-hex>
APP_BASE_URL=https://your-vercel-app.vercel.app

# Optional
ADMIN_BOOTSTRAP_SECRET=<set-admin-password-secret>
```

Generate secrets:
```bash
# Generate BETTER_AUTH_SECRET
openssl rand -hex 32

# Generate PHONE_ENCRYPTION_KEY
openssl rand -hex 32
```

### Step 6: Import Question Bank

After deployment with database:

```bash
# Set DATABASE_URL locally and run:
npx tsx scripts/seed-questions.ts
```

Or run once via Vercel CLI:
```bash
vercel env pull .env
npx tsx scripts/seed-questions.ts
```

## Local Development Setup

1. Copy environment template:
```bash
cp .env.example .env.local
```

2. Create local PostgreSQL database (or use Docker):
```bash
docker run -p 5432:5432 -e POSTGRES_PASSWORD=password postgres
```

3. Set variables in `.env.local`:
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/postgres
BETTER_AUTH_SECRET=development-secret-key
APP_BASE_URL=http://localhost:3000
EMAIL_FROM=test@example.com
```

4. Run migrations and seed:
```bash
npm run db:push  # or db:migrate for migrations
npm run db:seed
```

5. Start dev server:
```bash
npm run dev
```

## Database Migrations

```bash
# Generate migration
npm run db:generate

# Apply migration
npm run db:migrate

# Push schema directly (dev only)
npm run db:push

# Open database studio
npm run db:studio
```

## Production Checklist

Before deploying to production:

- [ ] Replace all placeholder emails with real domain
- [ ] Configure proper SSL certificates for email sender domain
- [ ] Set up proper DATABASE_URL with connection pooling
- [ ] Configure AI budget alerts and rate limits
- [ ] Test email verification flow
- [ ] Verify question bank was imported (should be 1000 questions)
- [ ] Test on mobile devices
- [ ] Configure custom domain in Vercel

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `BETTER_AUTH_SECRET` | Yes | 32+ char secret for sessions |
| `AI_PROVIDER` | Yes | `anthropic` or `openai` |
| `ANTHROPIC_API_KEY` | Conditional | Required if AI_PROVIDER=anthropic |
| `OPENAI_API_KEY` | Conditional | Required if AI_PROVIDER=openai |
| `AI_MODEL` | Yes | Model identifier (e.g., claude-3-5-haiku-20241022) |
| `RESEND_API_KEY` | Yes | Email provider API key |
| `EMAIL_FROM` | Yes | Verified sender email address |
| `PHONE_ENCRYPTION_KEY` | Yes | 32-char hex for phone encryption |
| `APP_BASE_URL` | Yes | Your production URL |

## Troubleshooting

**Email verification not working:**
- Verify RESEND_API_KEY is correct
- Check EMAIL_FROM domain is verified in Resend
- Check spam folder

**AI evaluation failing:**
- Verify AI provider API key is valid
- Check AI_MODEL is correct
- Review Vercel function logs

**Database connection issues:**
- Verify DATABASE_URL format
- Check Neon IP whitelist
- Review connection pooling settings