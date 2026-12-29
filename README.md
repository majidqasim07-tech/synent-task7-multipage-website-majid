# Majid Qasim: services website

Synent Technologies Web Development Internship, Task 7. Live: https://majidqasim07-tech.github.io/synent-task7-multipage-website-majid/

## Pages
Home (`index.html`), Services, Process and Contact.

## Features
Shared navigation and footer, responsive menu, scroll reveal and progress bar (reduced motion respected), FAQ, email draft form, per-page SEO metadata.

## Structure
`css/style.css`, `js/main.js`, `assets/`, `sitemap.xml`. No build step; fonts from Google Fonts.

## Run and maintain
Run `python3 -m http.server` and open http://localhost:8000. Header and footer are repeated in each HTML file, so update all four together. Pushing to `main` redeploys on GitHub Pages.
