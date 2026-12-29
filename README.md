# Portfolio V5 – Saint Michel Linus Nto Bessala

My engineering portfolio: projects, certificates and technical skills in mechanical engineering, simulation and automation.

**Live site:** https://michelcorp.github.io/Portfolio/

**GitHub:** https://github.com/michelcorp

## Credits

This site started from the open-source Portofolio_V5 template by Eki Zulfar Rachman ([EkiZR/Portofolio_V5](https://github.com/EkiZR/Portofolio_V5)). Please keep this credit if you reuse the code, and follow the original repository's terms.

## Tech stack

- **React** and **Vite** for the front end
- **Tailwind CSS** and **Material UI** for styling
- **Supabase** for portfolio data (projects, certificates) and the comment system
- **AOS**, **Framer Motion** and **Lucide** for animation and icons
- **SweetAlert2** for dialogs
- **FormSubmit** for contact-form email

## Prerequisites

- **Node.js 20 or newer** and **npm**

## Getting started

```bash
git clone https://github.com/michelcorp/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open the address shown in the terminal (usually `http://localhost:5173`). If you hit peer dependency errors, use `npm install --legacy-peer-deps`.

## Environment variables

Create a `.env` file in the project root (it is gitignored, never commit it):

```env
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
# Legacy alternative, still accepted:
# VITE_SUPABASE_ANON_KEY=your-anon-key
```

Only use a publishable or anon key here. Never put a `service_role` or secret key in front-end code. Restart the dev server after editing `.env`.

## Supabase setup

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for the security configuration and checklist. The site reads these tables:

- `projects`: `Title`, `Description`, `Img`, `Link`, `Github`, `Features` (jsonb array), `TechStack` (jsonb array)
- `certificates`: `Img` (image URL)
- `portfolio_comments`: `content`, `user_name`, `profile_image`, `is_pinned`

Edit rows in place in the Supabase dashboard rather than deleting and recreating them: project pages use the row `id` in their URL.

## Build and deploy

```bash
npm run build
npm run preview
```

Deployment to GitHub Pages runs from `.github/workflows/deploy.yml` on pushes to `main`. In the repository settings, set **Pages > Source** to **GitHub Actions** and add the repository secrets `VITE_SUPABASE_URL` and either `VITE_SUPABASE_PUBLISHABLE_KEY` or `VITE_SUPABASE_ANON_KEY`. See [DEPLOYMENT.md](DEPLOYMENT.md) and [TROUBLESHOOTING.md](TROUBLESHOOTING.md).

The production base path is `/Portfolio/` (it is case-sensitive and must match the repository name). Direct links to project pages work through `public/404.html`, which redirects to the single-page app on GitHub Pages.

## Contact

**Saint Michel Linus Nto Bessala**

- Website: https://michelcorp.github.io/Portfolio/
- GitHub: https://github.com/michelcorp
- Email: bessalamicheal@gmail.com
