# CV request by email

## Intent
A visitor must give a name and an email address before they get the CV.
The owner wants to know how many people ask for it.

## Approach
Selected: a form in a modal, one server route, and Resend.
Resend sends the PDF and keeps the contact list. No database is necessary.

Not selected:
- A form service. It cannot send the PDF to the visitor without a paid plan or more setup.
- A database. It adds a second service only to keep a list.

## Behaviour
- Each CV button opens the same modal.
- The route sends the PDF from `hire@raghavbuilds.online` to the visitor.
- The route then saves a Resend contact and sends a notice to the owner.
- The count is the number of contacts. A person who asks twice counts one time.
- The PDF is in `private/`, not in `public/`.
- The `/resume` page is removed. `/resume` and `/cv` go to the contact section.
- A hidden field stops simple bots. The visitor email does not contain the typed name,
  so the form cannot be used to send custom text to other people.

## Not included
Rate limits, a captcha, and a dashboard.
