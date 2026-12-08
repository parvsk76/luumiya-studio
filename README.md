# Luumiya Studio

Static, browser-only AI tools for studio.luumiya.com. No server uploads. No backend cost.

## Structure
- Each route is a real HTML file (`/about/index.html`), so every page is crawlable with its own title, description, canonical and JSON-LD.
- `assets/styles.css` shared styles; `assets/background-remover.js` loads the AI model only after a user uploads an image.
- `robots.txt`, `sitemap.xml`, `_redirects` and `_headers` for Cloudflare Pages.

## Publish to GitHub and Cloudflare Pages
1. `git init && git add . && git commit -m "Initial Luumiya Studio"`
2. Create an empty repo on GitHub, then `git remote add origin <url>` and `git push -u origin main`.
3. In Cloudflare: Workers & Pages > Create > Pages > Connect to Git. Select the repo. Build command: leave empty. Output directory: `/` (root).
4. Add the custom domain `studio.luumiya.com` in the Pages project settings.

Note: GitHub Pages ignores `_redirects` and `_headers`. Use Cloudflare Pages for this site.

## Before launch
- Add `public/og-image.png` (1200x630) and `apple-touch-icon.png` and `icon-*.png`. These are not included yet.
- Expand the tool pages to 700+ words of original editorial content.
- Includes Background Remover, Image Compressor & Resizer (`/image-studio/`), and Voice Cleaner tools.
