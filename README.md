# Sumit Kumar — Personal Portfolio & Freelance Client Acquisition Website

A production-ready personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript (strict mode)**, **Tailwind CSS**, **Framer Motion**, **React Hook Form**, **Zod**, and **Resend**.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 with intentional Light & Dark themes
- **Animations:** Framer Motion (`prefers-reduced-motion` aware)
- **Icons:** Lucide React
- **Forms & Validation:** React Hook Form + Zod (shared client/server schema)
- **Email Delivery:** Resend (via `/api/contact` Route Handler)

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and update the values:
   ```bash
   cp .env.example .env.local
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

See `.env.example` for all supported variables:

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical URL for metadata, `sitemap.xml`, and `robots.txt` |
| `NEXT_PUBLIC_UPWORK_URL` | Public | Direct link to your Upwork profile |
| `NEXT_PUBLIC_GITHUB_URL` | Public | Direct link to your GitHub profile |
| `NEXT_PUBLIC_LINKEDIN_URL` | Public | Direct link to your LinkedIn profile |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public | Displayed direct contact email |
| `RESEND_API_KEY` | Server-only | Resend API key for `/api/contact` |
| `CONTACT_TO_EMAIL` | Server-only | Recipient email address for contact inquiries |
| `CONTACT_FROM_EMAIL` | Server-only | Verified sender address in Resend |

> **Important:**
> - If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is not set, `/api/contact` returns HTTP `503` with a clear message rather than pretending the email was sent.
> - **Rate Limiting on Vercel:** `/api/contact` uses an in-memory sliding-window rate limiter (`src/lib/rate-limit.ts`). On multi-instance serverless deployments (such as Vercel), each warm instance maintains its own window and resets on cold starts. For strict global rate limiting across all serverless instances, swap in a shared store such as **Upstash Redis** (`@upstash/ratelimit`).

---

## Production Build & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Add the environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Deploy. Vercel automatically detects Next.js and configures the build.

---

## Updating Personal Content & Assets

- **Profile, Availability & Social Links:** Edit `src/data/site.ts` (or set `NEXT_PUBLIC_*` env vars).
- **Projects & Case Studies:** Edit `src/data/projects.ts` to add live demo URLs, GitHub repository links, or additional projects.
- **Services:** Edit `src/data/services.ts`.
- **Technical Expertise:** Edit `src/data/skills.ts`.
- **Experience, Process & Credibility:** Edit `src/data/experience.ts`.
- **Images & Screenshots:**
  - Replace `public/images/portrait-placeholder.svg` with your professional portrait (e.g. `public/images/portrait.jpg`) and update `SITE_CONFIG.portrait.src` in `src/data/site.ts`.
  - Replace `public/images/projects/nova-petzlife.svg` and `public/images/projects/webora.svg` with real application screenshots and update `thumbnail` in `src/data/projects.ts`.
