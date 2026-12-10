# Almuntazhar Mubarak — Personal Portfolio

Single-page portfolio (Motorsport Editorial × Industrial) built with HTML5, CSS3 and vanilla JavaScript. No backend, no build step.

## Before publishing — replace these
1. Photos in `assets/images/`: `profile.png`, `welding.jpeg`, `finance.jpeg`, `photographer.jpeg`, `formula-1.jpeg`, `wec-gt.jpeg`, `motocross.jpeg`, `drag-racing.jpeg` (only photos you have rights to use).
2. **Three real projects** in `index.html` (section `#projects`): title, description, technologies, link, and screenshots `project-1.png` to `project-3.png`. Do not use motorsport photos as screenshots.
3. Contact details in `#contact` (email, GitHub, LinkedIn, Instagram). Delete lines you don't use.
4. The "Goal" line in `#about`.
5. Optional CV: put `cv.pdf` in `assets/cv/`, then remove the `hidden` attribute on the Download CV link.

Missing images show a labelled placeholder box. The contact form sends through FormSubmit to `almuntazharmubarak2009@gmail.com`. The first time it is used, FormSubmit sends an activation link to that inbox — click it once, then messages arrive normally. To change the recipient, update both the form `action` in `index.html` and `FORM_ENDPOINT` in `js/script.js`.

## Structure
```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/images/   (your photos)
├── assets/cv/       (optional cv.pdf)
└── README.md
```

## Local preview
Open `index.html` in a browser, or run `python -m http.server` in this folder and visit http://localhost:8000.

## Deploy to GitHub Pages
1. Create a new repository on GitHub and set it to **Public**.
2. Upload all files so `index.html` is in the repository root.
3. Commit the changes.
4. Open **Settings → Pages**.
5. Under Source choose **Deploy from a branch**, pick `main` and `/ (root)`, then Save.
6. Wait a minute, then open `https://username.github.io/repository-name/`.
7. Test in a private window and on a phone, then submit: `Nama Lengkap | Kelas | Link Website Portofolio`.

## Code explanation (for teacher verification)
- **HTML**: semantic tags (`header`, `nav`, `main`, `section`, `figure`, `footer`). Each section has an `id` that the navbar links to (`#about`, `#skills`, ...).
- **CSS**: colours, fonts and spacing are variables in `:root`. Dark mode swaps those variables via `[data-theme="dark"]`. Layouts use CSS Grid; `@media` queries at 900px and 560px make it responsive.
- **JavaScript** (`js/script.js`, numbered comments): hamburger menu, active nav link on scroll, back-to-top, dark/light toggle, missing-image placeholder, Intersection Observer reveal, and contact form validation with regular expressions plus delivery through the FormSubmit AJAX endpoint.
