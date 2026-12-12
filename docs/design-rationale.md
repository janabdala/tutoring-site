For teams; a learner working alone can delete this file.

# Design rationale

Written by Gilles, Jan, Mathijs, Ward

Why your site looks and behaves the way it does. It is read by whoever changes the design later, so
they know what each choice protects.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

Write under the title who wrote this document, by first name or GitHub username.

## Sketches

<table width="100%"><tr></tr><tr><td>

**Guidance.** Show your first sketches of the main pages, at phone width and at laptop width, and
say in a few lines what you changed between them. Photos of paper sketches are fine.

Upload each picture to the `docs/` folder on GitHub (**Add file**, then **Upload files**), and show
it with a line such as `![Home page sketched at phone width](sketch-home-phone.jpg)`. Give the file
a name without spaces, and write that name with the same capitals. Keep faces and names out of the
photos.

**Example:** In the first sketch the reservation form was on a page of its own. In the second it is
on the event's page, under the seats left, so that the user sees both at once.

</td></tr></table>

- **Our sketches:**
  ![Booking page sketched at phone width](sketch-booking-phone.jpg)
  ![Booking page, second sketch at phone width](sketch-booking-v2-phone.jpg)
  ![Booking page sketched at laptop width](sketch-booking-laptop.jpg)
  ![Booking page, second sketch at laptop width](sketch-booking-v2-laptop.jpg)
- **What we changed between them:** In the first sketch a student could not see which session was chosen, and the full session looked like the session with places left. In the second sketch the chosen session has a thick border and the word "Chosen", the full session has a dashed border, and a line above the form repeats which session the student is booking. The same three changes are made at laptop width.

## Palette and type

<table width="100%"><tr></tr><tr><td>

**Guidance.** Define each colour once, as a custom property (a CSS variable) in
`src/app/(site)/globals.css`, and write one row per colour. Then write one row per pair of text
colour and background colour, with the contrast ratio you measured. Normal text needs at least 4.5:1,
and large text at least 3:1. Add rows as you need them.

**Example:** Text `#1d3557` on the page background `#f8f5ee`: 11.35:1, measured with WebAIM's
Contrast Checker. We chose a warm background because the library's own posters use one.

</td></tr></table>

| Colour (its name and value) | What it is used for |
| --- | --- |
| Ink `#312E81` | Text, headings, frames and button background |
| Canvas `#F8FAFC` | Background of the pages |
| Blue tint `#EEF2FF` | Panels and calm backgrounds, such as the home page panel |
| Link `#7C3AED` | Links and the keyboard focus ring |
| Ink soft `#46597A` | Secondary text |
| Brand `#F59E0B` | The solid offset behind framed items and the marker of the current page |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| Ink `#312E81` | Canvas `#F8FAFC` | 10.92:1 | WebAIM Contrast Checker |
| Ink `#312E81` | Blue tint `#EEF2FF` | 10.21:1 | WebAIM Contrast Checker |
| Canvas `#F8FAFC` | Ink `#312E81` | 10.92:1 | WebAIM Contrast Checker |
| Link `#7C3AED` | Canvas `#F8FAFC` | 5.45:1 | WebAIM Contrast Checker |
| Link `#7C3AED` | Blue tint `#EEF2FF` | 5.09:1 | WebAIM Contrast Checker |
| Ink soft `#46597A` | Canvas `#F8FAFC` | 6.76:1 | WebAIM Contrast Checker |
| Ink `#312E81` | Brand `#F59E0B` | 5.31:1 | WebAIM Contrast Checker |

- **Our fonts and sizes:** Hanken Grotesk (or the system font as a back-up). Body text is 17 px, headings run from 24 px up to about 72 px for the main headline and grow with the window width.
- **Why these colours and fonts fit our users:** We chose a purple and orange colour palette to give StudyBuddy a unique and recognisable identity. The dark purple creates a professional appearance, while the orange accents highlight important buttons and navigation elements. The light background makes the content easier to read. We use large headings and readable fonts because our target audience consists mainly of university students who need to find information quickly. The consistent colours and typography make the website easier to navigate on both phones and laptops.
  
## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | The content is arranged vertically. The introduction, buttons and information cards appear one below another. | The navigation is displayed horizontally. The introduction is shown in a large section, followed by three information cards next to each other. |
| Tutoring Sessions | Sessions are displayed in a single column so students can easily browse them. | Sessions are displayed in a wider layout, allowing students to compare available tutoring sessions. |
| Subjects | Subjects are arranged vertically for easy reading and navigation. | Subjects are displayed in a wider layout, making better use of the available screen space. |
| Tutors | Tutor information is arranged vertically to fit smaller screens. | Tutor information uses the wider screen to display content more efficiently, but the tutors are still below eachother. |
| Contact | Contact information and form fields are arranged vertically. | Contact information and form elements have more space and are easier to scan. |
| Booking page | The session information and booking form are arranged vertically. | The session description and booking form are displayed alongside the session details. |

## The principles we applied

<table width="100%"><tr></tr><tr><td>

**Guidance.** Name three to five design principles, each with the place on your site where it shows.
Four principles to start from:
- **Visibility of system status** (Nielsen's first heuristic): the site shows what is happening.
- **Error prevention** (also one of Nielsen's ten heuristics): the design stops the most common
  mistake before a user makes it.
- **Fitts's Law:** a large target close to the finger or the pointer is easy to hit.
- **Signifiers:** a button looks like a button, and colour is never the only signal.

The course's module on user experience teaches more: visual perception, the other heuristics of
Nielsen's ten, and UX patterns with their trade-offs.

**Example:** Visibility of system status: each event says how many seats are left. It shows on the
events list and on each event's page.

</td></tr></table>

| Principle | What we did | Where it shows on our site |
| --- | --- | --- |
| Visibility of system status | Each tutoring session shows how many places are still available. Students can immediately see whether they can book a session. | The tutoring sessions list and booking page |
| Signifiers | Buttons have a clear shape and contrasting colours. Full sessions are labelled "Full" so students understand that they cannot select them. Colour is never the only signal. | Navigation, session cards and booking page |
| Error prevention | Students can only select sessions that still have available places. Required fields help prevent incomplete bookings. | The booking form |
| Fitts's Law | We use large buttons with enough spacing so students can easily click or tap them, especially on smaller screens. | Homepage buttons, navigation and booking form |
| Consistency | We use the same colours, typography, navigation structure and button styles throughout the website. | All pages |

## Forms and feedback

<table width="100%"><tr></tr><tr><td>

**Guidance.** For each form, write what the user sees in each of the seven states. Where a state
cannot happen on a form, say so. Copy the two parts below for each further form. The states:
- **Empty:** what is required and what is optional.
- **Pending:** the request is on its way.
- **Invalid:** an answer is missing or wrong.
- **Full:** a rule refused the request, for example because the last seat was taken.
- **Failed:** the request did not get through, or no answer came back.
- **Repeated:** the same request was sent twice.
- **Saved:** the confirmation, which says honestly what happened.

**Example:** Full: the last seat was taken while the user was typing. The message says that the
event is full, the event now shows "Full", and the name and e-mail address stay in the form.

</td></tr></table>

**Form:** The booking form, on the session page

| State | What the user sees |
| --- | --- |
| Empty | Name and e-mail are required, the note is optional. Every field has a visible label |
| Pending | The button says "Saving your booking…" and cannot be pressed again until the answer is back |
| Invalid | A box at the top says which fields to check, a message under each field says what to change, and everything the student typed stays |
| Full | The booking form is replaced by a yellow warning box labelled "FULLY BOOKED". The message says "All places in this session have been booked." Students are advised to check the page again later because a place may become available if someone cancels. |
| Failed | "Your booking was not saved because of a problem on our side. Please try again in a minute." The details stay. If no answer comes back, the form says it cannot tell whether the booking was saved, and pressing the button again books only once |
| Repeated | Pressing the button twice never makes two bookings |
| Saved | "Your booking is saved." The confirmation says that no one will contact the student, because the site sends no e-mail |

## What makes it our own

<table width="100%"><tr></tr><tr><td>

**Guidance.** Say what differs from the starter beyond its colours: layout, fonts, images, words.
For a choice you kept from the starter, say why it fits your users.

**Example:** Every event card starts with its date in large type, because users look for a day
first. We kept the starter's form layout, because most of our users reserve on a phone.

</td></tr></table>

- **What differs from the starter:** We redesigned the website to create a unique identity for StudyBuddy. We introduced a purple and orange colour palette, a custom StudyBuddy logo, a redesigned navigation bar and a new homepage with the headline "Learn together. Achieve more." The homepage includes three information cards that guide students through exploring subjects, meeting tutors and booking tutoring sessions. We also redesigned the session pages with subject-specific images, clearer headings, improved spacing and visually distinct sections for session information and booking. The navigation bar highlights the current page, making it easier for students to understand where they are on the website. We added custom buttons with orange accents and used different background colours to separate important sections. The footer was customised with the StudyBuddy branding and navigation links. These changes make the website more recognisable, visually consistent and easier for students to navigate.
- **What we kept from the starter, and why it fits our users:** We kept the basic booking functionality because it allows students to reserve tutoring sessions in a simple way. We also kept the different booking states, such as pending, full, failed and saved, because they provide useful feedback during the reservation process. We kept the session availability information because students need to know which tutoring sessions still have available places. We also kept the general structure of the booking form because it is simple and familiar to users. However, we adapted the colours, layout, images, navigation and content to match the StudyBuddy identity. Our main goal was to create a website that is clear, accessible and easy to use for university students looking for academic support.
