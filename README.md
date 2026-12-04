# Portfolio website

A fast, responsive portfolio built with plain HTML, CSS and JavaScript (no build step).
The name in the hero is set in a variable font and reacts to the mouse.

## Edit your content
Open `data.js` and change everything marked `EDIT`: name, role, about text, education, skills, projects, email and links.
Replace `resume.pdf` with your own resume (keep the file name).

## Run locally
```
npx serve .
```
or `python -m http.server 8000` and open http://localhost:8000

## Deploy on Vercel
1. Push this folder to a new public GitHub repository.
2. On vercel.com choose **Add New > Project** and import the repository.
3. Framework preset: **Other**. Leave build command and output directory empty.
4. Click **Deploy**. Every `git push` to `main` redeploys the site.

## Files
| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Design, colours, responsive layout |
| `main.js` | Renders `data.js`, hero animation, theme toggle, copy email |
| `data.js` | **Your content** |
| `resume.pdf` | Replace with your resume |
