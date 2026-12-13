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
- **Fixed or not fixed:** Not merged yet — a fix attempt was prepared on branch `fix/subjects-sessions-tutors`, but was held back from merging because `Vercel – tutoring-site-mocha`, `CI / browser-checks`, and `CI / test` kept failing and detailed build/test logs were not accessible on my account without extra permissions or a local setup.
- **What we changed:** Prepared a candidate change to `src/app/(site)/subjects/page.tsx` on branch `fix/subjects-sessions-tutors` to show linked tutors per subject and link to filtered sessions (`/clinics?subject=...`) and `/tutors`; not merged to `main` yet until a teammate with log access checks why the build/browser/test checks failed.
- **Pull request:** Open PR on `fix/subjects-sessions-tutors` (not merged yet)

## The release check

- **Device and browser:** Not run yet
- **What we found with the keyboard only, and at phone width:** Not run yet
- **Our decision:** Not run yet

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Keyboard-only navigation, phone width, and retesting after a fix | Keyboard or mobile users might hit focus, layout, or booking friction that did not show up on a laptop in a single pass. |
