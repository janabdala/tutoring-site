# Content and structure

Written by: Mathijs

## Content inventory

| Item / section | User question | Needed content (including unknowns) | Source | Proposed responsible role | Views | Status |
| --- | --- | --- | --- | --- | --- | --- |
| Home hero & overview | What is StudyBuddy and how do I start? | Value proposition, primary call-to-action buttons (`Find tutoring sessions`, `Explore subjects`), and 3-step overview (`01 Explore subjects`, `02 Meet our tutors`, `03 Book a session`). | Team project / StudyBuddy concept | Content model and data | `/` | written |
| Tutoring sessions list & filter | Which tutoring sessions are available and how can I filter by subject? | Filter control (`Filter by subject`, `All subjects`, `Apply filter`), session count, and session cards with schedule, summary, and `Book this session` link. | Seeded StudyBuddy session data | Content model and data | `/clinics` | written |
| Session detail & booking form | How do I reserve a spot in a specific tutoring session? | Session details (`When`, `Place`), slot selector (`Choose a tutoring session (required)`), `Your name (required)`, `Your e-mail address (required)`, `What would you like help with? (optional)`, and `Book this slot` button. | Seeded StudyBuddy session/slot data | Transactional task | `/clinics/[slug]` (e.g. `/clinics/accounting`) | written |
| Subjects overview | Which subjects have peer tutoring available? | Subject cards (`Accounting`, `Economics A`, `Economics B`, `Mathematics 1A`, `Mathematics 1B`, `Statistics 1`) with image and short description; linked tutors from the subject side are not yet shown on the public site and need to be added/confirmed with the team. | Seeded StudyBuddy subject data | Informational task | `/subjects` | written |
| Tutors overview | Who are the student tutors and which subjects do they cover? | Tutor cards (`Alex Morgan`, `Casey Jordan`, `Jamie Parker`, `Robin Ellis`, `Sam Taylor`) with bio and listed `Subjects`. | Seeded StudyBuddy tutor data | Content model and data | `/tutors` | written |
| About StudyBuddy | What is the mission of StudyBuddy and how does it work? | Mission, target audience, 4-step explanation (`How it works`), and call-to-action (`Explore tutoring sessions`). | Team project / StudyBuddy concept | Informational task | `/about` | written |
| Contact & map | Where do sessions take place and how do I reach out? | `.example` contact email, example location (`Example location: UGent bibliotheek Tweekerken`), OpenStreetMap embed and standalone link; note that `hello@campuscycle.example` and workshop/repair clinic wording need cleanup/confirmation with the team. | Team project & OpenStreetMap | Informational task | `/contact` | to write |
| Privacy & booking confirmation | What happens to my test booking data and how is my reservation confirmed? | Privacy disclosure (booking fields saved, `/admin` access, retention, spam rate-limit IP hash, admin cookies, practice project notice, OpenStreetMap privacy link) and booking confirmation summary (`Booking confirmed!`, `Your booking`). | Team project / starter privacy & booking flow | Transactional task | `/privacy`, `/clinics/[slug]/booked` | written |

For changing content (sessions, slots, tutors, subjects, and site copy):
- Proposed editor: Content editor / team member in `/admin` (exact role assignment to be confirmed with the team).
- Proposed checker: Another team member before hand-in or content update.
- Review trigger: Schedule changes, new/removed subjects or tutors, or before a hand-in milestone.
- Publishing check: Verify fields, test/example data rules, and live rendering on the site.
- Retirement action: Remove or unpublish outdated sessions or slots in `/admin` so users cannot book past or inactive sessions.

## Content model

StudyBuddy uses collections for its tutoring domain (excluding `users`, `media`, and `pages`):

- **Subjects:** Subject title (`Accounting`, `Economics A`, `Economics B`, `Mathematics 1A`, `Mathematics 1B`, `Statistics 1`), description, and image.
- **Tutors:** Tutor name (`Alex Morgan`, `Casey Jordan`, `Jamie Parker`, `Robin Ellis`, `Sam Taylor`), bio, and linked subjects.
- **Tutoring Sessions / Clinics:** Session title/course, schedule/time summary, short description, location, and relation to subject/tutors (exact internal collection/field names to be confirmed with the team).
- **Time Slots / Sessions availability:** Date/time slot and remaining places for a tutoring session.
- **Bookings:** Chosen time slot/session, student name, student e-mail address, and optional help note (`What would you like help with?`).

### Relations and many-to-many
- **Tutors <-> Subjects (many-to-many):** Tutors can teach multiple subjects (for example, `Alex Morgan` lists `Mathematics 1A` and `Mathematics 1B`; `Casey Jordan` lists `Mathematics 1A`, `Mathematics 1B`, and `Accounting`), and each subject can be taught by multiple tutors.
- **Shown from both sides on the public site:** The tutor side is currently visible on `/tutors` (`Meet our tutors`, listing `Subjects` under each tutor). On `/subjects` (`Explore our subjects`), subjects are not clickable and linked tutors are not yet displayed on the public site (needs confirmation/implementation with the team so both sides are visible publicly).

### Content model diagram
![StudyBuddy content model](content-model-studybuddy.jpg.jpeg)

## Sitemap

Counting pages reachable via links from Home (7 counting pages):
1. **Home** (`/`) — Linked to/from main navigation, `Find tutoring sessions`, `Explore subjects`, `Browse subjects`, `Meet the tutors`, `View sessions`, and footer links — Introduces StudyBuddy and routes students to sessions, subjects, and tutors.
2. **Tutoring Sessions** (`/clinics`) — Linked from header, Home, `About`, and footer — Lists available tutoring sessions and provides subject filtering (`Filter by subject` + `Apply filter`).
3. **Session detail & booking page** (`/clinics/[slug]`, e.g. `/clinics/accounting`; single-record template counted once) — Linked from session cards via `Book this session` (and session title) — Displays session details and the `Book your place` reservation form.
4. **Subjects** (`/subjects`) — Linked from header, Home, and footer — Lists available subjects with descriptions and images.
5. **Tutors** (`/tutors`) — Linked from header, Home, and footer — Lists student tutors, their bios, and their subjects.
6. **About** (`/about`) — Linked from footer — Explains StudyBuddy's mission, audience, and how booking works.
7. **Contact** (`/contact`) — Linked from header and footer — Shows contact email, example location (`UGent bibliotheek Tweekerken`), and OpenStreetMap.

Non-counting pages (listed separately, do not count toward the 6–9 total):
- **Booking confirmation** (`/clinics/[slug]/booked`) — Shown after submitting a valid booking (`Booking confirmed!`), with links `Back to the session` and `Home`.
- **Privacy** (`/privacy`) — Linked from footer — Explains data handling, cookies, practice project rules, and OpenStreetMap privacy.
- **Not found (404)** — Shown for non-existent routes.

## Navigation labels

- Top navigation bar: `StudyBuddy` (brand link), `Home`, `Tutoring Sessions`, `Subjects`, `Tutors`, `Contact`.
- Footer `QUICK LINKS`: `Subjects`, `Tutors`, `Tutoring Sessions`, `About`, `Contact`, `Privacy`.

## Each user task, step by step

### Task 1 (Primary, transactional): Book a tutoring session slot

1. **Page:** Home (`/`)
   - **What the user does:** Click (or press Enter/Space on) `Find tutoring sessions` (or `View sessions`).
   - **What they see next:** The `Tutoring Sessions` page (`/clinics`) showing the subject filter and the list of available tutoring sessions.
2. **Page:** Tutoring Sessions (`/clinics`)
   - **What the user does:** Select a session and click (or activate via keyboard) `Book this session`.
   - **What they see next:** The session detail and booking page (`/clinics/[slug]`, for example `/clinics/accounting`) with `About this session`, `Session details`, and the `Book your place` form.
3. **Page:** Session detail & booking page (`/clinics/[slug]`)
   - **What the user does:** Select an available slot under `Choose a tutoring session (required)`, fill in `Your name (required)` and `Your e-mail address (required)` (using made-up test details), optionally enter text in `What would you like help with? (optional)`, and click `Book this slot`.
   - **What they see next:** The confirmation screen (`/clinics/[slug]/booked`) titled `Booking confirmed!` with `Your booking` details (`Tutoring session`, `Time`, `Location`) and links `Back to the session` and `Home`.

**Task outcome:** The user reserves a spot in a tutoring session using test details and sees the `Booking confirmed!` summary on screen.

### Task 2 (Secondary, finding): Filter tutoring sessions by subject

1. **Page:** Home (`/`)
   - **What the user does:** Click (or activate via keyboard) `Find tutoring sessions` (or `View sessions`).
   - **What they see next:** The `Tutoring Sessions` page (`/clinics`) showing `Filter by subject` (`All subjects`) and `Apply filter`.
2. **Page:** Tutoring Sessions (`/clinics`)
   - **What the user does:** Open the `Filter by subject` dropdown, choose a subject, and click `Apply filter`.
   - **What they see next:** The updated session count and the filtered list of tutoring sessions matching the chosen subject.

**Task outcome:** The user narrows down the displayed tutoring sessions to a chosen subject so they can find relevant sessions faster.
