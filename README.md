# Startupreneur landing page

This is the static landing page for Startupreneur. It's plain HTML, CSS and JavaScript, with no build step.

Design prototype: https://claude.ai/artifact/GxMaPjHzCHv9XqfFi3ttdD

## Run it locally

You can use any static server from the repo root. For example:

```bash
python -m http.server 5500
```

Then open http://localhost:5500.

## Pages

| File | Page | Who it's for |
| --- | --- | --- |
| `index.html` | Main (gateway) | Everyone. Visitors pick a path here. |
| `school.html` | For my school | B2B: school admins and teachers |
| `own.html` | On my own | B2C: individual learners |
| `explore.html` | Just exploring (About) | Visitors who aren't sure yet |

## Structure

```
css/styles.css                All styles, shared by every page (Poppins, design tokens, sections, responsive rules)
js/main.js                    All behaviour, shared by every page (see below)
assets/
  favicon/                    favicon.ico (16/32/48), favicon-32.png, apple-touch-icon.png (180),
                              icon-192.png, icon-512.png, site.webmanifest
  fonts/                      Poppins 400 / 500 / 600 (woff2)
  icons/                      Custom cursor (cursor-64.png, cursor-128.png)
  images/
    app-screens/              App screenshots shown in the hero phones (digest.webp, home.webp)
    brand/                    Wordmark pieces (wordmark-*.webp) and the logo mark (logo-mark.png)
    illustrations/            Gateway card illustrations (school, rocket, compass)
    partner-logos/            Partner school logos
    photos/                   Message section photos: <page>.webp for web, <page>-mobile.webp for mobile
```

`index.html` also has a small script in the `<head>`. It runs the first-visit intro animation and is skipped when a visitor comes back with `?home`.

## Behaviour in `js/main.js`

- **Smooth scrolling:** uses [Lenis](https://github.com/darkroomengineering/lenis) 1.1.13, loaded from unpkg (`https://unpkg.com/lenis@1.1.13/dist/lenis.min.js`).
  > **Note for devs:** for production, bundle Lenis locally (for example `npm i lenis@1.1.13`, or self-host the file) instead of loading it from unpkg. If the script fails to load, the page still works with normal scrolling.
- **Header:** hides when you scroll down and shows again when you scroll up.
- **Message sections (`.tag`):** stay pinned in the middle of the screen while each word lights up, then scroll on. Under `prefers-reduced-motion`, nothing pins and the text shows fully lit.
- **Partner logos:** the ticker, the "View all" grid and the hover labels.
- **App cards:** they expand and collapse.
- **FAQ:** an accordion.
- **Contact form** (`#lead` on `school.html`):
  - It validates the fields on the page and shows a thank-you message.
  - **It does not send data anywhere yet.**

## Still needed before launch

These are placeholders. The full request list is here: https://claude.ai/artifact/MuNzntMQ6i74cygSYtj7oS

1. **Teacher quotes:** the 12 quotes in "What teachers say" on `school.html` are real, from training feedback forms, and show the teacher's position only (no names, for privacy). Confirm with the Product Head that this is enough before launch. Student quotes on `own.html` show year level only.
2. **Get app:** App Store and Google Play links. Every "Get app" button points to the web app for now.
3. **QR code:** a real QR image for the footer and `own.html`. The current pattern is decorative.
4. **Log in / Create account:** confirm whether they should open specific screens. They point to the web app's home page for now.
5. **Privacy and Terms:** the URLs. The links are `#` for now.
6. **Contact form:** where submissions should go.
7. **Explore FAQ:** approval of the updated partner school answer.
