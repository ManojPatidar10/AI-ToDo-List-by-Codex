# Pausch AI LifeOS

Approval-first AI life planner for important-and-due-soon tasks, calendar scheduling, travel itinerary planning, bucket-list goals, expenses, and daily scheduling.

## Features

- Email OTP entry flow with demo OTP `246810`
- Randy Pausch-style task scoring for "important and due soon"
- AI proposal queue where users must approve or reject every suggested change
- Calendar scheduler, personal expenses, monthly spend insight, split-style tracking foundation
- Bucket list and itinerary creator with hotel/transit booking search links
- Google, WhatsApp, and X integration readiness cards with production env placeholders
- Mobile-first responsive UI optimized for smooth scrolling

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Live deployment

- Production alias: https://here-is-your-first-task-end.vercel.app
- Deployment URL: https://here-is-your-first-task-n8pveexlo.vercel.app

## Production setup

Copy `.env.example` to your deployment environment and add real provider credentials for:

- Email OTP provider such as Resend, SendGrid, or AWS SES
- Google OAuth for Calendar/Gmail
- X API app credentials
- WhatsApp Business Cloud API token
- Optional AI provider key

The current MVP uses a deterministic local planning engine when no AI key is configured and never applies AI changes without user approval.
