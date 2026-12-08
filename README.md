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
- Add your AdSense `ads.txt` (publisher ID) at the site root once your AdSense account is approved.
- Submit `https://studio.luumiya.com/sitemap.xml` in Google Search Console.
- Expand the tool pages to 700+ words of original editorial content.
- Tools: Background Remover (`/background-remover/`), Image Compressor, Resizer & Converter (`/image-studio/`), Voice Cleaner (`/voice-cleaner/`). Guides live in `/guides/`. Old `/audio-to-text` and SRT guide URLs redirect via `_redirects`.
