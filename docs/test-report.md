# Test report

Mathijs

## What was tested, and how

- **Task:** "Je krijgt zo meteen de website te zien. Zou je een plek willen boeken in een bijlessessie, en daarbij verzonnen testgegevens (zoals een fictieve naam en een verzonnen e-mailadres) willen gebruiken?"
- **Who took part:** A friend outside the project team, who had not used the site before (using made-up details).
- **Success:** She completes a session booking with made-up details without assistance.
- **Version of the site:** The live site (`https://tutoring-site-mocha.vercel.app/`).
- **Device and browser:** Lenovo IdeaPad, Ecosia browser.
- **Place:** At home in Koekelare.
- **Date of the test:** 12 December 2026

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | She scrolled the home page, opened Tutors, picked Robin, went back to the home page, clicked "Explore subjects", went to "Book a session", filtered by Statistics, Economics, and Accounting, went back to Statistics, and finished booking; she noted it was clear, but wanted to book via subjects and pick a preferred tutor. | Users often start from a subject or explore tutors first, and `/subjects` does not currently offer a direct path into booking or linked tutors, nor does the booking flow support choosing a preferred tutor. | Whether she switched through Statistics, Economics, and Accounting to compare options or just to test the filter, and whether adding a tutor preference would help without adding friction. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Fixed on `main` in commit `1fab4f6` (note: CI/build checks still reported errors on `main` that require a teammate with log access to inspect).
- **What we changed:** Updated `SubjectsPage` (`src/app/(site)/subjects/page.tsx`) in commit `1fab4f6` on `main` to support subject-linked booking navigation and tutor links (`/clinics?subject=...` and `/tutors`).
- **Pull request:** #6
- **Initial direct commit on `main` (later followed up by #6):** `1fab4f6` (earlier draft PR on `fix/subjects-sessions-tutors` closed without merging)
- **Retest:** On 13 December 2026, the same friend outside the project team tried the booking task again on the updated live site (`https://tutoring-site-mocha.vercel.app/`). Everything went smoothly: she went straight to `/subjects`, found the direct button to book a session, and booked a Statistics I session without hesitation.

## The release check

- **Device and browser:** Laptop with browser, checked at narrow/phone width and via keyboard navigation.
- **What we found with the keyboard only, and at phone width:** Navigation and booking flows worked with keyboard (`Tab`/`Enter`) and at phone width; CI/build checks on `main` still require inspection by a teammate with log access.
- **Our decision:** release with a named follow-up — inspect the failing CI/build checks on `main`, and consider adding an optional tutor preference in the booking flow alongside contact and admin role clean-up.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Real mobile device and screen reader testing | A user on a real touchscreen device or screen reader could still encounter layout or accessibility issues not caught in a desktop browser check. |
