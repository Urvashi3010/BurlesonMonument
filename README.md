# Burleson Monuments — React site

Responsive 8-page site (Home, Memorials, Memorial detail, Granite Colors, Gallery, Our Story, FAQ, Contact).

## Run
```bash
npm install        # react, react-dom, esbuild
npm start          # builds to dist/ and serves http://localhost:5173
# or: npm run build   → static files in dist/ (host anywhere)
# or: npm run dev     → esbuild watch (run `node serve.mjs` in another terminal)
```
Routing is hash-based (`#/memorials/slant-markers`), so any static host works with no rewrite rules.

## Structure
- `src/data.js` – business details, memorials, memorial categories and category galleries, granites, gallery, FAQ (edit content here)
- `src/components/` – Header, Footer, Motion (Reveal / SplitHeading / Parallax), ImageCard, Lightbox, GranitePicker, Elevation, ConsultForm
- `src/pages/` – one file per route
- `src/styles.css` – design tokens, layout, motion; `prefers-reduced-motion` handled at the end
- `src/images/` – photography cropped from the reference screenshots
- `public/images/memorials/<category-slug>/` – add ten category-specific photographs as `01.jpg` through `10.jpg` in each category folder. The category galleries already map these paths; update `CATEGORY_GALLERIES` in `src/data.js` only when changing a slot title or caption. Files in `public/` are copied into `dist/` at build time.

## Notes
- The consultation form has no backend. Its submitted state offers a prefilled `mailto:` to info@burlesonmonuments.com; wire a real endpoint in `ConsultForm.jsx` `submit()`.
- Fonts (Cormorant Garamond, Plus Jakarta Sans) load from Google Fonts; Georgia / system sans are the fallbacks.
