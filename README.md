# Career Portfolio Website

A warm, editorial personal portfolio inspired by `dhrruwa.com`, ready for job applications.

## Folder Structure
- `index.html` — Main single-page portfolio
- `project.html` — Dedicated project detail page (`project.html?project=<slug>`)
- `assets/portfolio-data.js` — **Edit this one file** to update your name, bio, skills, projects, links, and resume
- `assets/style.css` — Light/dark theme styling, typography, and responsive layout
- `assets/main.js` — Section renderer, scroll animations, marquee, particle canvas, and contact modal
- `assets/images/` — Drop your own portrait, project screenshots, and workstation photos here

## Step-by-Step Customization
1. **Add your photos** to `assets/images/` (e.g., `profile.png`, `workstation.jpg`, `project-1.png`).
2. **Add your Resume PDF** to `assets/` (e.g., `assets/My-Resume.pdf`).
3. **Edit `assets/portfolio-data.js`** to fill in your name, job title, bio, experience, projects, links, and `resumeUrl`.
4. **Configure the Contact Form (Optional):** Sign up for a free key at [Web3Forms](https://web3forms.com/) and paste it into `web3formsAccessKey` in `assets/portfolio-data.js`. (If left blank, clicking **Send Message** opens the visitor's email app pre-filled with your `contactEmail`.)
5. **Preview locally** by running a local server (for example `python -m http.server 8080`) and opening `http://localhost:8080`.
6. **Deploy for free** on Vercel, Netlify, or GitHub Pages by uploading this folder.
