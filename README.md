# Taiwo Adesitimi — Personal Website

A clean, responsive personal website built with HTML, CSS and JavaScript.

## Pages
- `index.html` — short introduction and profile photo space
- `portfolio.html` — selected projects
- `services.html` — detailed services

## Personalize before launch
1. Replace `YOUR_EMAIL@example.com` in all three HTML files with your contact email.
2. Add your portrait as `assets/images/taiwo-profile.jpg`. Replace the `portrait-placeholder` element on the homepage with:
   `<img class="profile-photo" src="assets/images/taiwo-profile.jpg" alt="Taiwo Adesitimi">`
   Then add `.profile-photo{width:100%;height:390px;object-fit:cover;border-radius:8px}` to the stylesheet.
3. Add verified project screenshots and links as projects are ready.

## GitHub Pages
The site is a static HTML/CSS/JavaScript website. GitHub Pages deployment is configured through `.github/workflows/pages.yml`. Set the Pages source to **GitHub Actions** in repository Settings → Pages.

No build command or framework is required.
