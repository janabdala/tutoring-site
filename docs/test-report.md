# Test report

Written by: Mathijs

## What was tested, and how

- **Task:** "Je krijgt zo meteen de website te zien. Zou je een plek willen boeken in een bijlessessie, en daarbij verzonnen testgegevens (zoals een fictieve naam en een verzonnen e-mailadres) willen gebruiken?"
- **Who took part:** A friend outside the project team, who had not used the site before (using made-up details).
- **Success:** The participant completes a session booking with made-up details without assistance.
- **Version of the site:** The live site (`https://tutoring-site-mocha.vercel.app/`).
- **Device and browser:** Lenovo IdeaPad, Ecosia browser.
- **Place:** At home in Koekelare.
- **Date of the test:** 12 December 2026.

## What we saw

| # | Behaviour (what you saw) | Interpretation (what you think it means) | Uncertainty (what you are not sure of) |
| --- | --- | --- | --- |
| 1 | The participant scrolled the home page, opened Tutors, selected Robin, returned to the home page, clicked "Explore subjects", went to "Book a session", filtered by Statistics, Economics and Accounting, returned to Statistics, and completed the booking. She said the process was clear but wanted to book directly through subjects and choose a preferred tutor. | Students may explore subjects and tutors before booking. A direct booking link from subjects could make the process easier. An optional tutor preference might also help students. | It is unclear whether the participant switched between subjects to compare options or simply to test the filter. It is also unclear whether adding a tutor preference would improve the experience without making booking more complicated. |

## What we changed, and the retest

- **Finding:** 1
- **Fixed or not fixed:** Partially fixed. Subject-linked booking navigation was implemented, but choosing a preferred tutor is still not available.
- **What we changed:** Updated `SubjectsPage` (`src/app/(site)/subjects/page.tsx`) in commit `1fab4f6` on `main` to support subject-linked booking navigation and tutor links (`/clinics?subject=...` and `/tutors`).
- **Pull request:** #6
- **Initial direct commit on `main`:** `1fab4f6` (an earlier draft pull request on `fix/subjects-sessions-tutors` was closed without merging).
- **Retest:** On 13 December 2026, the same participant tested the updated live website again. She went directly to `/subjects`, found the booking button and successfully booked a Statistics I session without hesitation.
- **Result:** The subject-linked booking improvement passed the retest. The optional tutor preference remains a future improvement.

## The release check

- **Device and browser:** Laptop with browser, checked at narrow/phone width and using keyboard navigation.
- **Keyboard testing:** Navigation and booking worked using Tab and Enter.
- **Phone-width testing:** The booking flow worked at a narrow screen width without reported layout problems.
- **CI/build checks:** Automated checks on `main` reported errors that still require investigation by a teammate with access to the logs.
- **Our decision:** Release with documented follow-up work. The booking process works, but the CI/build errors and remaining requirements must be addressed by the next developer.

## Remaining requirements

The following requirements are marked as "not yet" in `docs/requirements.md`:

1. **R8 - Shareable filters:** Filtered session lists cannot be bookmarked or shared, and the Back button does not restore the selected filter.

2. **R9 - Tutor and subject navigation:** Students can navigate from subjects to tutors, but tutor pages do not link back to the subjects they teach.

3. **R10 - Tutor information:** Sessions show their subject, time and available places, but do not display the tutor before booking.

These requirements have not been fully implemented. They are documented in `HANDOVER.md` for future development.

## Not tested yet

| Not tested | What could go wrong because of it |
| --- | --- |
| Real mobile device testing | The booking flow may have layout or interaction problems on an actual smartphone that were not visible during desktop browser testing. |
| Screen reader testing | Students using assistive technology may encounter accessibility problems that were not detected during keyboard testing. |
| Security update process | Software updates may introduce problems if the update procedure is not tested. |
| Monitoring process | Website or booking failures may go unnoticed if monitoring is not verified. |
| Database backup restoration | Data may not be recoverable if a backup cannot be restored successfully. |

## Final conclusion

The user test showed that a student unfamiliar with the website could successfully book a tutoring session using made-up information.

The main usability issue identified during testing was the lack of direct booking navigation from the subjects page. This was improved and successfully retested on 13 December 2026.

The website meets 15 of the 18 requirements recorded in `docs/requirements.md` as of 17 December 2026.

Requirements R8, R9 and R10 remain incomplete. CI/build errors and untested procedures are also documented for future work.

The remaining issues and recommended next steps are listed in `HANDOVER.md`.
