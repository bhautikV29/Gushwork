# Gushwork - HDPE Product Landing Page

This repository contains a static, responsive marketing website for an HDPE pipes and fittings business.
It is built with plain HTML, CSS, and JavaScript (no framework or build pipeline).

## Project Overview

The site is a single-page landing experience focused on product presentation and lead capture.
It includes:

- Hero gallery with thumbnail navigation and desktop zoom lens
- Sticky responsive navigation with mobile menu toggle
- Technical specification table section
- Feature cards and FAQ accordion
- Application carousel and manufacturing process tabs/stepper
- Testimonials, portfolio/resources sections, and contact CTA
- Datasheet and callback modal forms

## Tech Stack

- HTML5 (`index.html`)
- CSS3 (`styles.css`)
- Vanilla JavaScript (`script.js`)
- Static assets (`assets/`)

## Folder Structure

```text
.
├── index.html          # Main page markup
├── styles.css          # All styling and responsive behavior
├── script.js           # UI interactions and components logic
├── assets/             # Images, logos, and icons used by the page
└── README.md
```

## Run Locally

Because this is a static site, you can run it directly or through a local server.

### Option 1: Open directly

Open `index.html` in your browser.

### Option 2: Use a local server (recommended)

From the project root, run one of the following:

```bash
python3 -m http.server 5500
```

Then open:

`http://localhost:5500`

## Development Notes

- Main content and section layout are in `index.html`.
- Design tokens, responsive breakpoints, and component styles are in `styles.css`.
- Interactive behaviors (gallery, accordions, carousel, tabs, modals, nav state) are in `script.js`.
- Several content blocks currently use placeholder/demo copy and links (`href="#"`).
- Some images are local assets, while a few hero gallery slides use remote Unsplash URLs.

## Key Sections in the Page

- Hero
- Technical Specifications
- Features
- FAQ
- Applications
- Manufacturing Process
- Testimonials
- Portfolio
- Resources & Downloads
- Contact / CTA
- Footer

## Customization Guide

### Brand/content updates

- Update company and product copy in `index.html`.
- Replace logo and icon assets in `assets/`.
- Update contact details (phone/email/address) in footer and CTA sections.

### Visual/theme updates

- Modify CSS custom properties in `:root` inside `styles.css` for colors, spacing, and radii.

### Interaction updates

- Adjust slider images, process steps, and modal handling logic in `script.js`.

## Known Limitations

- Forms are currently frontend-only (no backend/API submission).
- Resource download links are placeholders.
- There is no automated testing or lint setup yet.

## Next Improvements (Suggested)

- Connect forms to a backend or form service (with validation and success/error states).
- Replace placeholder text and links with production content.
- Add SEO/social tags and favicon assets.
- Add performance optimizations (image compression, lazy-loading strategy audit).
- Add basic code quality tooling (Prettier/ESLint) and deployment workflow.
