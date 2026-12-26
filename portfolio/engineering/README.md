# Amine Kella — Software Engineer portfolio

Use Node.js 22+ and Python 3. No dependency installation or secrets required.

1. Run `npm run build` to generate the five HTML pages.
2. Run `npm test` to check local links, anchors and page headings.
3. Run `npm run dev` and open [the local portfolio](http://127.0.0.1:4194/).

## Editing

- Edit projects.mjs for the summaries, roles, learning notes and reproduction steps. Update build.mjs for the biography, CV, navigation, contact and social preview URL. Rebuild after edits.
- static/style.css and static/site.js are source files served directly. Keep static/assets when rebuilding. The DM Sans and IBM Plex Mono subsets and their licenses come from the main portfolio. The four illustrations are generated editorial artwork. The source links provide the actual coursework.
- The printable CV and project roles use the supplied resume. The Download CV links serve the supplied PDF in static/assets, including its phone number. Replace that file when updating the CV. HirePath has an email inquiry link because no public source was provided.
- If moving hosts, update og:image and regenerate static/assets/social.jpg from a 1200 × 630 crop of the home page. A private host may block social crawlers.

## Quick checks

- On a 320px phone and wide desktop, check the menu, card titles, contact address and case studies for clipping. Disable motion and confirm navigation is immediate.
- Tab from the skip link through navigation and content. Enter opens links, Escape closes the mobile menu and restores focus. Check the visible outline.
- Follow each source link and the profile links. Check the printable CV on A4.
- Email opens the visitor’s email app with the public address. Check the recipient, then discard the draft. No website form or server receives messages.

