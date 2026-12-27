# Shrey Kataria – Portfolio

Plain HTML, CSS and JavaScript. No install, no build step.

## Run it on your PC
- Easiest: double-click `index.html`. It opens in your browser.
- Optional local server (from this folder): `python -m http.server 8000`, then open http://localhost:8000
- Fonts (Inter, Space Grotesk) load from Google Fonts, so you need internet to see them. Offline, the page still works with system fonts.

## Folder
- `index.html`: page structure
- `styles.css`: design (colours are the variables at the top: `--accent` is the teal)
- `script.js`: **all your content is at the top of this file**
- `assets/photo.jpg`: your photo (4:5 portrait works best)
- `assets/coniaps-paper.pdf`: your CONIAPS paper

## Edit content (top of `script.js`)
- `SITE`: photo path, email, LinkedIn, GitHub
- `ACH`: achievements
- `SKILLS`: skill tags
- `PROJECTS`: title, description, stack, GitHub link (`url`). Add or delete entries as needed.
- `PUBS`: papers. Fill `doi` and `pdf` and a button appears. Leave them `""` and the button is hidden.
- `FACTS`: the four info rows in About

## Replace the photo
Save the new image as `assets/photo.jpg` (or change `SITE.photo` to its path).

## Deploy (free)
- Netlify Drop: go to app.netlify.com/drop and drag this whole folder in. You get a live link in seconds.
- GitHub Pages: push this folder to a repo, then Settings > Pages > deploy from the main branch.
- Vercel: `npx vercel` in this folder, or import the repo.
Keep the folder structure as is, so the photo and PDF paths keep working.
