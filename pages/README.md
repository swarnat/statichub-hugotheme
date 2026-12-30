# Documentation

VitePress site, published with GitHub Pages by `.github/workflows/docs.yml`.

```bash
npm ci
npm run dev           # preview with live reload
npm run build         # also checks internal links
npx playwright install chromium   # once
npm run screenshots   # all screenshots from exampleSite, or: npm run screenshots -- gallery-
```

GitHub Pages has to be set to "GitHub Actions" once, in the repository settings under Pages.
