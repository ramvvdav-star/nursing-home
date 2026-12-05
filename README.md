# Shivesh Nursing Home & Maternity Centre

Official web application for **Shivesh Nursing Home & Maternity Centre** (A-96, Ground Floor, Shankar Garden, Opposite Rajmandir, Vikaspuri, New Delhi – 110018).

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons, Motion (`motion/react`)
- **Backend**: Node.js + Express (`server.ts`) with optional **Supabase** PostgreSQL persistence
- **Deployment**: Vercel-compatible build (`npm run build`) + SPA routing (`vercel.json`)

## Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (optional):
   Copy `.env.example` to `.env`. Without Supabase credentials, the application runs in clearly labelled Preview Mode using temporary server memory.

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   The application starts on `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run lint
npm start
```

## Supabase Setup (Optional for Production Persistence)

1. Create a Supabase project and run the SQL in `supabase/schema.sql` inside the Supabase SQL Editor.
2. Set the following **server-side** environment variables (never expose `SUPABASE_SERVICE_ROLE_KEY` with a `VITE_` prefix):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `ADMIN_PASSCODE` (choose a strong management passcode for `/admin`)
   - `NOTIFICATION_WEBHOOK_URL` (optional webhook for instant appointment enquiry alerts)

## Vercel Deployment Steps

1. Push the repository to GitHub/GitLab.
2. Import the project in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. Note: `vercel.json` configures SPA rewrites so all 25 routes resolve cleanly on refresh. For serverless `/api/*` execution on Vercel without a standalone Node host, deploy `server.ts` on a Node/Cloud Run service or expose `/api/*` as Vercel Serverless Functions alongside your Supabase environment variables.
