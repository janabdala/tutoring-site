# Project brief

Written by: Jan, Gilles, Mathijs and Ward

The short description of your site: who it is for and what it does. Its reader has never seen your
site, so write what a stranger needs to understand it. Keep the brief
to one page; the details belong in `docs/requirements.md`.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## What the site is for

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write the promise the site makes as one sentence, in the form given below. The
sentence names no feature and no product. Then describe the organisation or topic the site is about.
Choose a real organisation only if it knows about the project and agrees.

**Example:** Millbrook Library's events help people in the city to reserve a seat at a free event,
so that the library knows before each event how many people are coming. Millbrook Library is a
made-up city library. It runs author talks, a reading group and story hours for children.

</td></tr></table>

- **The promise:** StudyBuddy helps first-year students to book a tutoring session, so that the tutors know in advance who is coming and what they need help with.
- **Who runs it:** A group of senior students who tutor, coordinated by one tutor coordinator.
- **What it offers:** Short tutoring sessions in subjects such as statistics, economics and accounting, given by senior students.
- **Real or made up:** StudyBuddy is a made-up peer-tutoring service at a university faculty.

## Its users

<table width="100%"><tr></tr><tr><td>

**Guidance.** Write one row per kind of user. Two or three kinds are enough.

A team fills in the two other tables too: two comparable sites that serve similar users, and the
questions the team cannot answer yet. Working alone, you may delete those two tables.

**Example:** A parent looks for a story hour and reserves two seats, so that the family knows it has
a place. The events coordinator opens the reservations of an event, so that she knows how many chairs
to set out. Not known yet: how many people come without a reservation. We will ask the coordinator to
count them at two events.

</td></tr></table>

| Kind of user | What they come to do | What they have when it is done |
| --- | --- | --- |
| A first-year student who struggles with a subject | Finds a tutor for that subject and books a session | A booked place, so the student knows help is waiting |
| The tutor coordinator | Opens the bookings of a session | Knows how many students come and which subject they need |

| Comparable site (its address) | Date we looked | One thing we learned from it |
| --- | --- | --- |
| https://bijleshuis.be/hoe-het-werkt/ | 1 December 2026 | It explains the service in three numbered steps before it asks the visitor to fill in a form. |
| https://www.mysherpa.be/nl/hoger/bijles | 1 December 2026 | It has a separate page for each subject, so a student starts from the subject that is difficult. |

| What we do not know yet | How and when we will find out |
| --- | --- |
| How many students come to a tutor without booking | We ask the coordinator to count them during two weeks. |
| Whether students want to choose a specific tutor or only a subject | We ask the person in the first usability test. |

## The two tasks, ranked

<table width="100%"><tr></tr><tr><td>

**Guidance.** Task 1 is the primary task: the task that must work before anything else. Write each
task as an action, with its type. The four types:
- **Informational:** the user finds and understands something.
- **Transactional:** the user sends something that the site saves, such as a reservation.
- **Application:** the user does ongoing work on information that changes.
- **Platform:** users create content and interact with each other.

Your two tasks have different types, and at least one is transactional. For each task, say what users
lose when it fails. Then say in two or three sentences why task 1 must work first.

**Example:** 1. Reserve a seat at an event (transactional). Outcome: the reservation is saved for an
event that still had a seat, and the user sees an honest confirmation. When it fails, the library
does not know how many people are coming. 2. Find the events of this month that suit you
(informational). Outcome: the user knows the date, the place and the age group of each event. When it
fails, a user can still ask at the library's desk. Reserving must work first, because nothing else
tells the library how many people are coming.

</td></tr></table>

1. **Task 1 (the primary task):** Book a place in a tutoring session.
   - **Type:** Transactional
   - **Outcome:** The booking is saved for a session that still had a free place, and the student sees an honest confirmation.
   - **When it fails:** The tutors do not know who is coming, and a student may arrive at a full session.
2. **Task 2:** Find a tutor for a subject.
   - **Type:** Informational
   - **Outcome:** The student knows which tutors teach the subject and when they are available.
   - **When it fails:** A student can still ask a friend or the coordinator, but loses time.

**Why task 1 must work first:** Without booking, the tutors cannot prepare and a session can be overfull. A student who cannot find a tutor can still ask someone, but a booking that is lost or sold twice costs the student and the tutor their time. So booking must work before anything else.

## Constraints

<table width="100%"><tr></tr><tr><td>

**Guidance.** A constraint must hold whatever is built. The first three lines below are the
project's own limits: keep them. In the last line, add what the organisation can and cannot do, in
people, time and budget. If you have nothing to add, write "None".

**Example:** Millbrook Library has one events coordinator and no budget for paid software this year.

</td></tr></table>

- Test data only: made-up names, e-mail addresses and bookings, never real personal data.
- No payments.
- Free plans only.
- The tutors are volunteers with limited time, and there is no budget for paid software.

## Not in this version

<table width="100%"><tr></tr><tr><td>

**Guidance.** List what you decided to leave out, so that nobody mistakes it for something
forgotten. Give each item its reason, and the condition under which you would look at it again. Two
or three rows are usual.

**Example:** No waiting list for full events: we found no need for one yet. We look at it again if
events are full more than a week before they take place.

</td></tr></table>

| Left out | Why | We look at it again when |
| --- | --- | --- |
| Online payment | The project allows no payments. | The service continues after the course and wants to charge a fee. |
| Student accounts | A booking needs only a name and an e-mail address. | Students ask to see or change their earlier bookings. |
| Reminder messages | The tutors cannot keep up an extra channel this term. | Many booked students do not show up. |
