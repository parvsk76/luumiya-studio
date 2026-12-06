# Luumiya Studio

Static, browser-only AI tools for studio.luumiya.com. No server uploads. No backend cost.

## Theme & Layout Architecture (v2.0)
- **Top Utility Bar (`.topbar`)**: Displays privacy/local-processing status pills and quick support/privacy links.
- **Sticky Navigation Header (`header.site`)**: Brand mark with studio badge, single-row navigation links with active page highlighting (`aria-current="page"`), primary launch CTA, and responsive mobile drawer (`#navToggle` / `#mobileDrawer`).
- **Breadcrumb Navigation (`.crumbs`)**: Consistent trail across subpages and 404.
- **Shared Stylesheet (`/assets/styles.css`) & Motion Script (`/assets/motion.js`)**: Externalized theme tokens (dark/light automatic support), cards, buttons, tool UI, and multi-column footer (`footer.site`) across all HTML pages.
- **External Tool Modules**: `/assets/background-remover.js`, `/assets/audio-to-text.js`, and `/assets/voice-cleaner.js`.

## Publish to GitHub and Cloudflare Pages
1. `git init && git add . && git commit -m "Luumiya Studio v2.0 theme"`
2. Create an empty repo on GitHub, then `git remote add origin <url>` and `git push -u origin main`.
3. In Cloudflare: Workers & Pages > Create > Pages > Connect to Git. Select the repo. Build command: leave empty. Output directory: `dist` (or `/` if uploading contents of `dist`).
4. Add the custom domain `studio.luumiya.com` in the Pages project settings.
