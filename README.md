# LeaseIQ CRE

Placeholder landing page for LeaseIQ CRE, AI-first commercial property management software for small and mid-size commercial landlords.

> The intelligent platform for commercial property management.

Built with Next.js (App Router) and TypeScript. No database, environment variables or API keys are needed, and the page is fully static.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Edit the content in `app/page.tsx` and the styles in `app/globals.css`.

## Deploy to Vercel

**Option A: Vercel CLI (no GitHub needed)**

```bash
npm i -g vercel
vercel          # preview deploy; accept the detected Next.js defaults
vercel --prod   # production deploy
```

**Option B: GitHub import**

1. Push this folder to a new GitHub repository.
2. In Vercel, choose Add New > Project and import the repository.
3. Keep the detected Next.js framework preset and default build settings, then click Deploy.

Every later push to the main branch redeploys automatically.
