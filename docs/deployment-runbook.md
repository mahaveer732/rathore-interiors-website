# Deployment Runbook

## Environments
- `development`: local iteration.
- `preview`: every pull request branch on Vercel.
- `production`: main branch deployment.

## Setup Steps
1. Create GitHub repository and connect to Vercel.
2. Add project environment variables from `.env.example`.
3. Configure custom domain `www.rathoreinteriors.com`.
4. Add DNS records from Vercel in domain provider panel.

## CI/CD
- Use GitHub Actions for lint and typecheck.
- Vercel auto-builds preview and production.
- Protect `main` with required status checks.

## Rollback
- Use Vercel dashboard `Deployments -> Promote previous deployment`.
- Validate contact form and WhatsApp CTA after rollback.

## Post-Deploy Checklist
- Home and contact page render correctly.
- Form submits and email is received.
- GA4 and Clarity events appear.
- Sitemap and robots are accessible.
