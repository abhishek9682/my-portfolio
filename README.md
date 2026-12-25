<<<<<<< HEAD
# Abhishek Raj Sharma — Developer Portfolio

Personal portfolio website built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **next-themes**.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Updating Content & Media

All portfolio data lives in a single typed file: [`src/data/portfolio.ts`](src/data/portfolio.ts).

- **Resume PDF**: Place your actual PDF at `public/Abhishek_Raj_Sharma_CV.pdf`, then optionally set `resumeConfig.lastUpdated` in `src/data/portfolio.ts` (e.g. `"December 2026"`). Rebuild/redeploy so the Preview and Download buttons activate automatically.
- **Profile Photo**: Add an image inside `public/` and set `profile.avatarImageUrl` (e.g. `"/profile.jpg"`). Leave as `null` to keep the initials (`AR`) avatar.
- **Project Screenshots & Links**: Add images under `public/projects/` and set `previewImageUrl`, `playStoreUrl`, `githubUrl`, or `liveDemoUrl` on any project entry. Unset URLs stay hidden.
- **Certificates**: Add certificate image paths to `imageUrl` and verified links to `credentialUrl` inside `certifications`.
- **Contact Form Backend (Optional)**: Set `NEXT_PUBLIC_CONTACT_ENDPOINT` in `.env.local` or your hosting provider to send form submissions to a secure backend endpoint (e.g. Formspree or a custom API). Without it, the form uses an honest `mailto:` fallback.
- **Canonical Site URL**: Set `NEXT_PUBLIC_SITE_URL` in your deployment environment so `sitemap.xml`, `robots.txt`, and Open Graph metadata point to your live domain.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository into [Vercel](https://vercel.com/new).
3. Optionally configure `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_CONTACT_ENDPOINT`.
4. Deploy.
=======
# my-portfolio
>>>>>>> 9073ace9611e6ab8954a5915179b7d908ff5ae3d
