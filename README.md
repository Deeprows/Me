# Taiwo Adesitimi — Personal Portfolio

A responsive personal portfolio for Taiwo Adesitimi. Built with plain HTML, CSS and JavaScript. No package installation or build command is required.

## Website sections
- Home and professional introduction
- About and Sociology background
- Android app creation, web development and AI-assisted development
- Portfolio featuring Deeprowss and additional project categories
- Skills and contact section

## Before publishing
1. Replace `YOUR_EMAIL@example.com` in `index.html` with your real email address.
2. Replace the LinkedIn placeholder URL with your actual profile.
3. Upload your portrait to `assets/images/taiwo-profile.jpg`. Then replace the `photo-placeholder` div in `index.html` with:
   `<img class="profile-photo" src="assets/images/taiwo-profile.jpg" alt="Taiwo Adesitimi">`
   Add CSS: `.profile-photo{width:185px;height:150px;object-fit:cover;border-radius:7px}`
4. Add real project screenshots, verified project links and technologies as appropriate. Current project artwork is illustrative.

## Preview
Open `index.html` in a browser.

## Cloudflare Pages deployment
This repository is designed for Cloudflare Pages with Git integration:
1. Open Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git.
2. Choose the GitHub repository `Deeprows/Me`.
3. Production branch: `main`.
4. Framework preset: `None`.
5. Build command: leave empty.
6. Build output directory: `/` (repository root).
7. Deploy. Future commits to `main` will trigger deployments automatically.

The default Pages hostname will be selected during project creation. To use `taiwoadesitimi.pages.dev`, the Pages project must be named `taiwoadesitimi` if that Cloudflare Pages subdomain is available.

## Custom domain
You can later register `taiwoadesitimi.dev` (subject to availability) and add it under the Pages project → Custom domains.

## Notes
- This is a static website and does not require a backend or database.
- The email action opens the visitor's email app; it is not a server-side contact form.
- No real contact details or personal photograph have been invented.
