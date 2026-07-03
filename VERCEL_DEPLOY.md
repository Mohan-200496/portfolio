# Vercel Deployment

This portfolio is already ready for Vercel as a static site.

## Recommended Repo Structure
Keep the root simple so Vercel can serve the site without extra configuration:

```
Portpolio/
   index.html
   styles.css
   script.js
   VERCEL_DEPLOY.md
   README.md
   .gitignore
   6886Mohanavel.jpg
   WhatsApp Image 2026-06-27 at 9.54.49 PM.jpeg
   Mohan Resume.pdf
   *.pdf
```

If you want a cleaner long-term structure later, move assets into folders like `assets/images/` and `assets/docs/`, then update the paths in `index.html`.

## What Vercel will use
- `index.html` as the entry page
- `styles.css` for styling
- `script.js` for animations and interaction
- Local image/PDF assets in the project root

## Deploy Steps
1. Push this folder to a GitHub repository.
2. Go to Vercel and choose **New Project**.
3. Import the repository.
4. Keep the defaults:
   - Framework preset: **Other**
   - Build command: **None**
   - Output directory: **Root**
5. Deploy.

## Deployment Safety Checklist
- Keep `index.html` in the repository root.
- Keep referenced images and PDFs committed to the repo.
- Avoid renaming files unless you also update the paths in `index.html`.
- Use `.gitignore` so OS and editor files do not pollute the repository.

## Notes
- No build step is required.
- Keep the files in the repository root so the relative image and PDF links continue to work.
- If you later move assets into folders, update the paths in `index.html`.
