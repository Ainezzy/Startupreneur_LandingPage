# Startupreneur landing page

This is the static landing page for Startupreneur. It's plain HTML, CSS and JavaScript, with no build step.

Design prototype: https://claude.ai/artifact/GxMaPjHzCHv9XqfFi3ttdD

**Frontend devs: start with [`landing_page.md`](landing_page.md).**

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
| `404.html` | Page not found | Anyone on a broken or old link. Serve it for unknown URLs with a 404 status. |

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
    affiliations/             DOST and DICT logos ("Supported by" row on the gateway), Serial Disruptors logo (footer)
    app-qr.webp               QR code to get the app (footer, own.html hero)
    app-screens/              App screenshots shown in the hero phones (digest.webp, home.webp)
    brand/                    Wordmark pieces (wordmark-*.webp) and the logo mark (logo-mark.png)
    illustrations/            Gateway card illustrations (school, rocket, compass)
    partner-logos/            Partner school logos
```

`index.html` also has a small script in the `<head>`. It runs the first-visit intro animation and is skipped when a visitor comes back with `?home`.

## Behaviour in `js/main.js`

- **Smooth scrolling:** uses [Lenis](https://github.com/darkroomengineering/lenis) 1.1.13, loaded from unpkg (`https://unpkg.com/lenis@1.1.13/dist/lenis.min.js`).
  > **Note for devs:** for production, bundle Lenis locally (for example `npm i lenis@1.1.13`, or self-host the file) instead of loading it from unpkg. If the script fails to load, the page still works with normal scrolling.
- **Header:** hides when you scroll down and shows again when you scroll up. Below 1024px (tablet and mobile) the header and footer show only "Get app"; web shows Log in and Create account.
- **Message sections (`.tag`):** stay pinned in the middle of the screen while each word lights up, then scroll on. Under `prefers-reduced-motion`, nothing pins and the text shows fully lit.
- **Partner logos:** the ticker with hover labels (the "View all" grid was removed; its script is guarded and does nothing).
- **App cards:** they expand and collapse.
- **FAQ:** an accordion.
- **Contact form** (`#lead` on `school.html`):
  - It validates the fields on the page, then the button shows "Submitting" and "Submitted". There is no thank-you screen.
  - **It does not send data anywhere yet.** See `landing_page.md`.

## Still needed before launch

The web dev adds these. Full notes: [`landing_page.md`](landing_page.md).

1. **Contact form:** connect it to GoHighLevel so each entry becomes a lead for the sales team. Every field is required. On submit the button shows "Submitting", then "Submitted" with a tick, and stays disabled. No thank-you screen; one form per visit, a refresh allows another. If sending fails, the button comes back and a red line reads "Couldn't send. Check your connection and try again." (add `?fail=1` to the URL to preview it). No consent checkbox.
2. **Get app:** add the App Store and Google Play links. Every "Get app" button points to the web app home for now.
3. **QR code:** the current one works (it opens the App Store or Google Play). Swap in a high-quality image.
4. **Log in / Create account:** link to the app's auth page.
5. **Privacy and Terms:** add them on the live site (`https://app.startupreneurship.online/privacy`, `/terms`).

Done: About us and every "Serial Disruptors" mention (`https://www.serialdisruptors.ph/`), every "DisruptorX" mention (`https://www.serialdisruptors.ph/disruptorx`), and the footer Facebook icon (`https://www.facebook.com/startupreneur.ph`).

## UX decisions

- **Quote cards use a school icon, not school logos.** Many school logos are too detailed to read at this size. Cards show the position or year level and the school name, never a personal name.
- **No consent checkbox on the form:** filling it in means the visitor wants to be contacted.
- **Partner school FAQ:** the sales team sets a presentation meeting with the person who fills in the form. Copy points to the form, not a call.
