# Startupreneur landing page: handoff for the frontend devs

Design is final. This file covers what is built, what you add, and the rules to keep.

- **Repo:** https://github.com/Ainezzy/Startupreneur_LandingPage (branch `main`)
- **Prototype (clickable, matches the repo):** https://claude.ai/artifact/GxMaPjHzCHv9XqfFi3ttdD
- **Handoff doc (comment here):** https://claude.ai/artifact/51xz2GU8NqiDA64PEWQekb
- **Stack:** plain HTML, CSS and JavaScript. No build step. Run any static server from the repo root, for example `python -m http.server 5500`.

## 1. Pages

| File | Page | Audience | Main action |
| --- | --- | --- | --- |
| `index.html` | Gateway | Everyone | Pick a path: For my school, On my own, Just exploring |
| `school.html` | For my school | B2B: school admins and teachers | Contact form (`#lead`) |
| `own.html` | On my own | B2C: individual learners | Get the app / Create account |
| `explore.html` | Just exploring | Visitors not sure yet | Learn more, then pick a path |
| `404.html` | Page not found | Anyone on a broken or old link | Back to home (black button, goes to `index.html?home`). Not indexed by search engines. |

`index.html` plays a first-visit intro. Visitors coming back with `?home` skip it.

## 2. What you need to add

| # | Item | What it is | Where | Now | To do |
| --- | --- | --- | --- | --- | --- |
| 1 | **Contact form → GoHighLevel** | The B2B lead form. Schools fill it in to ask about Startupreneur. GoHighLevel is the CRM where the sales team processes leads; Alyssa suggested it as the best fit. | `school.html`, form `#lead` | Validates, then fakes the send (`js/main.js`) | Send each entry to GoHighLevel as a lead for the sales team. Field list and behaviour in section 3. |
| 2 | **Get app links** | Where mobile visitors download the app | Get app buttons: header and footer on tablet and mobile; `own.html` hero on mobile | `https://app.startupreneurship.online/` | Add the App Store and Google Play links. |
| 3 | **QR image** | Lets web visitors scan to get the app on their phone | Footer (web), `own.html` hero and final CTA (web) | `assets/images/app-qr.webp`, works and opens the stores | Replace it with a high-quality image. Keep the same size and border. |
| 4 | **Log in / Create account** | Takes visitors into the app to sign in or sign up | Header and footer on web, all pages; `own.html` hero and final CTA | `https://app.startupreneurship.online/` | Link to the app's auth page. |
| 5 | **Privacy and Terms** | The legal pages every public site needs | Footer, all pages | `/privacy` and `/terms` on `app.startupreneurship.online` | Publish the pages on the live site and check the links. |
| 6 | **Lenis** | The smooth scroll library. Without it, scrolling and the pinned word-reveal sections look glitchy. | `js/main.js` | Loaded from unpkg (`lenis@1.1.13`) | Bundle or self-host it so it can't fail to load. Keep it on. |
| 7 | **Launch basics** | Standard pieces a live site needs | All pages | Not in the repo | Add link preview tags (Open Graph, plus `twitter:card`) so a shared link shows a title, description and image; analytics; a skip-to-content link; and serve `404.html` for any unknown URL with a 404 status. Use root-relative paths (`/css/styles.css`) on `404.html` so it loads at any URL depth. |

## 3. Contact form (`school.html`, `#lead`)

**Fields (all required):**

| Field | ID | Type | Rule |
| --- | --- | --- | --- |
| Name | `f-name` | text | Not empty |
| Role | `f-role` | text | Not empty |
| School | `f-school` | text | Not empty |
| Email | `f-email` | email | Valid email format |
| Contact number | `f-phone` | tel | 7–20 characters: digits, spaces, `+ ( ) -` |
| Grade levels | `#gchips` chips | multi-select | At least one: Grades 1–3, Grades 4–6, JHS, SHS, College |
| Number of students | `f-size` | select | A choice is picked |
| What would you like to know? | `f-msg` | textarea | Not empty |

There is **no consent checkbox**: filling in the form means the visitor wants to be contacted.

**Validation:** on submit, each empty or invalid field gets a red border and its error line. Errors clear as the visitor types.

**Submit button states:**

| State | Button | Notes |
| --- | --- | --- |
| Default | "I'm interested to learn more" | Gradient primary |
| Loading | Spinner + "Submitting", disabled | `aria-busy="true"` |
| Sent | Tick + "Submitted", green, stays disabled | `#send-status` announces it to screen readers |
| Failed | Back to default, enabled | Red line under it: "Couldn't send. Check your connection and try again." Answers stay filled in. |

- **No thank-you screen.** The form stays on the page.
- **One form per visit.** A page refresh lets the visitor send another.
- To preview the failed state in the prototype or repo, add `?fail=1` to the URL. Remove this switch once GoHighLevel is connected.
- After GoHighLevel is connected, the sales team reaches out to set a presentation meeting. The FAQs already say this.

## 4. Links already set

| Element | URL |
| --- | --- |
| About us, Serial Disruptors logo, every "Serial Disruptors" mention | `https://www.serialdisruptors.ph/` |
| Every "DisruptorX" mention | `https://www.serialdisruptors.ph/disruptorx` |
| Facebook icon (footer) | `https://www.facebook.com/startupreneur.ph` |

External links open in a new tab (`target="_blank" rel="noopener"`).

## 5. Design tokens (`css/styles.css`, `:root`)

| Token | Value | Use |
| --- | --- | --- |
| `--ink` | `#191919` | Main text |
| `--ink-2` | `#7B746E` | Secondary text |
| `--brand` | `#E32E0F` | Brand red |
| `--gold` | `#FFAD08` | Brand gold |
| `--grad` | `#FFAD08 → #E32E0F` | Primary buttons only |
| `--bg` / `--card` | `#F6F6F6` / `#FFFFFF` | Page / cards |
| `--line` | `#EDEDED` | Borders |
| `--dark` / `--on-dark` | `#191919` / `#CFC9C4` | Footer and dark sections |
| `--err` / `--err-bg` | `#AE2811` / `#FFEFED` | Errors |
| `--ok` / `--ok-bg` | `#3D735A` / `#EAF7EE` | Success ("Submitted") |
| `--font` | Poppins 400 / 500 / 600 | Only typeface (self-hosted in `assets/fonts`) |
| `--ease` | `cubic-bezier(0.22,1,0.36,1)` | Default motion curve |

**Breakpoints:** web ≥ 1024px, tablet 640–1023px, mobile < 640px. Content is capped at 1200px wide.

## 6. Behaviour to keep (`js/main.js`)

- **Header:** hides on scroll down and shows on scroll up. Web shows Log in and Create account; tablet and mobile show Get app only.
- **Message sections (`.tag`):** pin mid-screen while each word lights up in turn.
- **Partner schools:** logo ticker with hover labels, 56+ schools.
- **Feedback cards:** a grey school icon, the position or year level, and the school name.
- **FAQ:** accordion.
- **Reduced motion:** under `prefers-reduced-motion`, nothing pins, text shows fully lit, and the spinner slows down.

## 7. Content rules (please keep)

- **No personal names or photos of real people** on public pages. Use the position or year level and the school only.
- **School icon, not school logos,** on feedback cards. Many school logos are too detailed to read at that size.
- **Sentence case** for headings, buttons and labels.
- **Real figures only.** Don't add stats or counts that the team hasn't confirmed.
- **Gradient on primary buttons only,** never on backgrounds.

## 8. Before launch: checklist

- [ ] Form sends to GoHighLevel, and a test entry reaches the sales team
- [ ] Failed send shows the error line; `?fail=1` switch removed
- [ ] App Store and Google Play links on every Get app button
- [ ] High-quality QR image in place, and it scans on iPhone and Android
- [ ] Log in and Create account open the auth page
- [ ] Privacy and Terms pages live
- [ ] Lenis bundled or self-hosted
- [ ] Link preview tags, analytics, skip-to-content link
- [ ] A made-up URL (for example `/abc/xyz`) shows the 404 page with styles and images, and returns status 404
- [ ] Checked on web (1280), tablet (768) and mobile (390): no horizontal scroll, buttons keep their text inside

Questions about the design: ask the UX/UI designer.
