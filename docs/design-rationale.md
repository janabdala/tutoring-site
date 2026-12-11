For teams; a learner working alone can delete this file.

# Design rationale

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
| Ink `#312E81` | Text and headings |
| Page `#F8FAFC` | Background of the pages |
| Soft `#EEF2FF` | Cards and panels, such as the sessions |
| Primary `#7C3AED` | Buttons and links |
| Accent `#F59E0B` | Marks the chosen session |
| Muted `#E5E7EB` | Background of a full session |
| Error `#B91C1C` | Error messages |

| Text colour | Background colour | Contrast ratio | Measured with |
| --- | --- | --- | --- |
| Ink `#312E81` | Page `#F8FAFC` | 11.96:1 | WebAIM Contrast Checker |
| Ink `#14213D` | Soft `#E3EBFA` | 10.96:1 | WebAIM Contrast Checker |
| White `#FFFFFF` | Primary `#7C3AED` | 5.62:1 | WebAIM Contrast Checker |
| Primary `#7C3AED` | Page `#F8FAFC` | 5.08:1 | WebAIM Contrast Checker |
| Ink `#312E81` | Accent `#F59E0B` | 6.94:1 | WebAIM Contrast Checker |
| Ink `#312E81` | Muted `#E5E7EB` | 8.90:1 | WebAIM Contrast Checker |
| Error `#B91C1C` | Page `#F8FAFC` | 6.23:1 | WebAIM Contrast Checker |

- **Our fonts and sizes:** Hanken Grotesk (or the system font), headings 28–32 px, body text 16–17 px.
- **Why these colours and fonts fit our users:** The purple palette gives StudyBuddy its own identity and helps it stand apart from the starter site. The light background keeps long texts easy to read, while the orange accent highlights important actions and the selected session. Dark text and strong contrast improve readability on both phones and laptops.

## Layout at phone and laptop width

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per main page: how it is laid out at each width. The starter's checks
look at both widths.

**Example:** On a phone, the events are one column of cards and the filters open from a button. On a
laptop, the cards are three in a row and the filters stay visible on the left.

</td></tr></table>

| Page | On a phone (390 px wide) | On a laptop (1100 px wide) |
| --- | --- | --- |
| Home | The menu bar is at the top, and below it, everything is neatly and clearly arranged one below the other. | The menu bar is still at the top (various sections side by side), and below that, everything is now side by side and clearly visible. |
| Booking page | Very small but with everything arranged one below the other still clearly. | More room, very clearly and everything besides eachother. |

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
| Visibility of system status | Each session says how many places are left, for example "2 places left" | The session list and the booking page |
| Signifiers | A session with room looks like a button. A full session says "Full" and is no longer a button. Colour is never the only signal | The session list |
| Error prevention | The form lets a student choose only sessions that still have room | The booking form |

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
| Full | "This slot is full. Choose another time." The details stay, so the student can choose another session |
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

- **What differs from the starter:** The menu, the logo, the headline and all the words are about tutoring (Tutoring Sessions, Subjects, Tutors). The home page has its own headline and buttons, and a light blue panel in place of the starter's workshop photo.
- **What we kept from the starter, and why it fits our users:** We kept the booking form and its states (pending, full, failed, saved), because students book on a phone and the form keeps what they typed when a session is full or something goes wrong. We kept the list of sessions with the places left, because a student can see at once which session still has room. We kept the starter's font and button style, because the large buttons and the clear headings are easy to read and tap on a phone.
