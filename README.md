# rahulsanghvi.me

Personal site. React + Vite, one component, no runtime dependencies beyond React.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build in dist/
```

- **Content** (roles, projects, about, links): `src/App.tsx`
- **Layout and styles**: `src/components/quiet-portfolio.tsx`, adapted from
  [Quiet Portfolio Template](https://kedhar-components.pages.dev/#quiet-portfolio-template)
  by Kedhareswer Naidu (MIT, see `LICENSE-template`).

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). `public/CNAME` pins the custom domain.

Namecheap DNS (Advanced DNS tab for rahulsanghvi.me):

| Type  | Host | Value                   |
|-------|------|-------------------------|
| A     | @    | 185.199.108.153         |
| A     | @    | 185.199.109.153         |
| A     | @    | 185.199.110.153         |
| A     | @    | 185.199.111.153         |
| CNAME | www  | rsanghvi21.github.io.   |
