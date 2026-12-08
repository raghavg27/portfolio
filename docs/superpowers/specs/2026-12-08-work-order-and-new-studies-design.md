# Work order, two new case studies, and hobby work

## Intent
The "Work I've shipped" section must show the work of the owner in the order that the owner selected.
Wishcode and GitIssue are new to the section. Song Hop and Hisaab show as hobby work.

## Goals
- Show seven projects in this order: Shway App, Wishcode, Squared Up, GitIssue, Steno, Equity Crew, Git Guide.
- Give Wishcode and GitIssue full case study pages, equal in depth to the other pages.
- Show Song Hop, then Hisaab, in a small hobby row below the project cards.

## Non-goals
- No change to the text of the other five case studies.
- No change to the system design section or to the services section.
- No case study pages for the hobby work.

## Anti-goals
- No claim that the repository of the project does not support. No invented user numbers or results.

## Approaches
1. Full case study pages for Wishcode and GitIssue. More text to write and to check. Selected by the owner.
2. Cards only, with links to the live site and the code. Quicker, but the two cards look thin.

## Design
- Content stays in `data/content.js`. The order of the case study list sets the order of the cards,
  the `/work` page, the previous and next links, the sitemap and `llms.txt`.
- The AI evaluation writeup stays first on the `/work` page.
- Wishcode and GitIssue: status "Live · open source", with a live link and a code link.
  The text comes from the README, documents, code and tests of each repository.
- Hobby row: a "Hobby work" label, then for each project a name, one line, a live link and a code link.
- Home page "Live" links use the same order, without Squared Up. Squared Up stays under "Now building".
- "6 Products" changes to "7 Products". Hobby work does not count.
- The `/work` page description changes to include the two new studies.

## Calls made by the builder
- The name stays "Squared Up".
- Seven cards in two columns leave one empty cell. The last card uses the full width.
- The Wishcode page uses the landing page screenshot from its repository. The GitIssue page has no
  screenshot unless its repository has one.
- Hisaab is described as a game night tracker for teen patti that records amounts and moves no money.

## Checks
- A test confirms the card order, the hobby order and the "Live" link order.
- The tests and the production build pass.
- The home page, `/work` and the two new pages are checked in a browser, on desktop and phone widths.

## Constraints
- Simple English, with no contractions or em dashes, in all new text.
- Local commits only. No push.
