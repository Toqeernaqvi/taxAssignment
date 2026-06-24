# Deployment Notes

## Recommended Platform

Vercel is recommended because this is a Next.js application.

## Environment Variables

No environment variables are required for the default simulated assistant.

Optional:

```txt
NEXT_PUBLIC_SITE_URL=https://your-deployment-url.example
```

Use `NEXT_PUBLIC_SITE_URL` to generate sitemap URLs with the deployed domain.

## Build Commands

```bash
npm install
npm run build
```

## Local Production Check

```bash
npm run build
npm start
```

Then open:

```txt
http://localhost:3000
```

## Vercel

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Use the default Next.js build settings.
4. Add `NEXT_PUBLIC_SITE_URL` if a deployed URL is available.
5. Deploy.

## Other Platforms

Platforms such as Netlify, Render, Railway, and Fly.io can also run the app if they support the Next.js production build and `npm start` workflow.

## Notes

The app uses local structured product data and deterministic assistant logic. No database, authentication, or external AI service is required by default.
