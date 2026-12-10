# Nayan Ganesh Patil — Personal Portfolio

A clean, ATS-friendly, accessible, and responsive personal portfolio website built with semantic HTML5, CSS3, and vanilla JavaScript.

## Included Files

- `index.html` — Main portfolio website (`Home`, `About`, `Skills`, `Projects`, `Education`, `Creative Work`, `Contact`)
- `resume.html` — Printable, ATS-structured web resume
- `assets/Nayan_Ganesh_Patil_Resume.pdf` — Selectable-text PDF resume for direct download
- `assets/screenshots/` — Screenshots captured from the **Water Service Provider (WSP)** project
- `styles.css` — Responsive stylesheet with subtle animations and `prefers-reduced-motion` support
- `script.js` — Mobile drawer, scroll spy, lightbox screenshot preview, gallery filter, copy helpers, and `mailto:` composer
- `vercel.json` — Static hosting configuration for Vercel

## Run Locally (No Terminal Commands Needed)

- **Windows One-Click:** Double-click `Run_Portfolio.bat` — it automatically starts a local server and opens your portfolio in the browser.
- **Direct Open:** Double-click `index.html` to open it directly in any browser.
- **From Terminal (Optional):**
  ```bash
  cd portfolio
  python run_portfolio.py
  ```

## Upload to GitHub

To host the portfolio in its own GitHub repository:

```bash
cd portfolio
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/nayanpatil0722/<your-portfolio-repo>.git
git push -u origin main
```

## Deploy to Vercel

### Option 1: GitHub + Vercel Dashboard (Recommended)
1. Push the `portfolio` folder to a GitHub repository.
2. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New Project**.
3. Import your repository.
4. Keep **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** as `.` (or `portfolio` if pushing the parent folder).
5. Click **Deploy**.

### Option 2: Vercel CLI
```bash
npm i -g vercel
cd portfolio
vercel --prod
```

## Adding Your Graphic Design Artwork

When ready to replace the placeholders in the **Creative Work** section:
1. Save your images (`.png`, `.jpg`, or `.webp`) inside `assets/creative/`.
2. In `index.html`, replace the `.creative-placeholder` `<div class="creative-placeholder">...</div>` inside each `.creative-card` with an `<img src="assets/creative/your-image.jpg" alt="Descriptive alt text" loading="lazy">` element.
3. Re-generate `assets/Nayan_Ganesh_Patil_Resume.pdf` via `resume.html` (**Print / Save PDF**) whenever you update your resume.
