# Design: Shway App case study

Date: 2026-12-08
Size: small change
Status: waiting for approval

## Purpose

The site shows Shway as a landing page only. The main work of the owner on Shway is the app.

- The Shway App must show that work, as Founding Software Engineer.
- The landing page must show only that the owner can build good websites.

## Approaches

| Approach | Result |
|---|---|
| A. The app replaces the landing page as work card and case study. The landing page stays as service proof. | Selected by the owner. The main work is clear. The long website write-up is removed. |
| B. Keep two cards and two case studies. | Not selected. Shway shows two times. |

## Changes

1. **Case study.** Replace the content of the `shway` entry. The name is "Shway App". The address stays `/work/shway`.
2. **Source.** Use `shway-platform/my-docs/shway-app-case-study.md`. Include the role, the product, the system diagram, six decisions and the measured results.
3. **Store links.** Show "App Store" and "Google Play" buttons on the work card and the case study.
4. **Website service card.** The proof link text is "Shway Website Landing Page". It opens letshway.com in a new tab.
5. **Top of page.** The "Live" link text is "Shway App".
6. **Search text.** Add the Shway App to the description of the case study list page.
7. **Old screenshot.** Delete `public/work/shway-site.png`.

## Decisions by the builder (check these)

- **Speed figure.** Use the measured result from the source document: 1,394 ms to 63 ms. Also use it on the home page record line, in place of "about 30 milliseconds".
- **Top figure.** Change "6 Products, Shipped solo" to "6 Products, Shipped". A team built the app.
- **User count.** Publish "7,000+ registered users".
- **Screenshot.** The case study has no image, because there is no app screenshot yet.
- **Left out.** The section "What I would do differently" and production incidents are not published.

## Not in scope

- The system design band on the home page.
- The resume.
- Job titles and bullet points in the work record data.

## Checks

- `npm run build` and `npm test` pass.
- In a browser: the work card, the case study page, the service card link and the top link show the new content.
