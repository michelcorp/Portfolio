# Supabase Setup & Hardening Guide

## GitHub Actions Secrets Setup

For automated deployment via `.github/workflows/deploy.yml`, configure these repository secrets in **Settings → Secrets and variables → Actions**:

1. `VITE_SUPABASE_URL` — your project URL from **Supabase Dashboard → Project Settings → API** (e.g. `https://xjjavzszqzkrtfsfxise.supabase.co`).
2. `VITE_SUPABASE_ANON_KEY` — your anon or publishable key from **Supabase Dashboard → Project Settings → API Keys**. Never commit raw keys directly into docs or workflow files.

For local development, place the same two variables in a gitignored `.env` file and restart the Vite dev server.

## Database & Storage Security Configuration

Migration `harden_portfolio_schema_and_storage` applies the following safeguards:

- **`storage.buckets` (`profile-images`)**:
  - `file_size_limit`: `5242880` bytes (5 MB)
  - `allowed_mime_types`: `image/jpeg`, `image/png`, `image/webp`, `image/gif`, `image/avif` (blocks SVG/HTML/script uploads)
- **`public.portfolio_comments`**:
  - `is_pinned` (`NOT NULL DEFAULT false`) and `created_at` (`NOT NULL DEFAULT now()`)
  - Check constraints: `user_name` trimmed length 1–50, `content` trimmed length 1–500, `profile_image` must be `NULL` or an `https://` URL (max 1024 chars)
  - Composite index `idx_portfolio_comments_pinned_created_at (is_pinned, created_at DESC)`
- **Least-privilege PostgREST grants (RLS remains enabled)**:
  - `public.projects` & `public.certificates`: `SELECT` only for `anon` and `authenticated`
  - `public.portfolio_comments`: `SELECT` and `INSERT` only (with RLS enforcing `is_pinned = false` on public inserts)

## Deployment Notes

- **GitHub Actions**: In **Settings → Pages**, set **Source** to **GitHub Actions** so every push to `main` builds with repository secrets and publishes to `https://michelcorp.github.io/portofolio_v5/`.
- **Contact Form Email**: Messages submitted in `src/Pages/Contact.jsx` are sent via FormSubmit (`formsubmit.co`), not Supabase Auth/SMTP.

## Verification Checklist

1. Replace the placeholder rows in `public.projects` and `public.certificates` (`REPLACE_WITH_YOUR_*`) with real portfolio data.
2. Confirm `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set in GitHub Actions Secrets.
3. Visit `https://michelcorp.github.io/portofolio_v5/` and confirm DevTools Console shows no Supabase configuration errors.
