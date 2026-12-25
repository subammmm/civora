# Civora: notes for coding agents

Civora is a Next.js App Router site (JavaScript) deployed on Vercel. Read [README.md](../README.md) and [AGENTS.md](../AGENTS.md) first.

- Scholarships live in `app/scholarships/scholarships-data.js`. Set `lastVerified` only after checking the official page.
- The site address comes from `lib/site.js`. Do not hardcode it elsewhere.
- `public/` holds static files served as they are.
- Before opening a pull request, run `npm run lint`, `npm run type-check`, `npm test` and `npm run build`.
