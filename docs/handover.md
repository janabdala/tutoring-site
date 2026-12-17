# Hand-over

Everything the next owner of this site needs. Never write a
password, a secret or a connection string in this file.

**How to fill in this file**

- Write your own text in the lines and tables under each grey box.
- Replace every TODO, and the hint after it, with your own text. A section that still holds a TODO
  counts as not filled in.
- Delete a line or a table row that you do not use.
- The grey boxes are guidance. The course's checks do not read them, so you may keep them or delete
  them. In the editor, a box is every line from the one that starts with `<table` to the line
  `</td></tr></table>`: to delete a box, delete all of those lines.

In a team, write under the title who wrote this document, by first name or GitHub username.

## Who owns what

<table width="100%"><tr></tr><tr><td>

**Guidance.** Start with where everything is. Then fill in the first table: for each service, the
name of the account that owns it. Secrets stay in Vercel's settings and in `.env.local` on your own
computer; this file says who holds them.

**Example:** GitHub: the account `millbrook-events`, which belongs to one team member. Gap: the
repository must be transferred to the library before that member leaves.

</td></tr></table>

- **Live site:** https://tutoring-site-mocha.vercel.app
- **Repository:** https://github.com/janabdala/tutoring-site
- **Admin screen:** https://tutoring-site-mocha.vercel.app/admin

| Service | What it holds | Owner (account name, not the password) |
| --- | --- | --- |
| GitHub | the code | janabdala |
| Vercel | the live site and its settings | janabdala |
| Neon | the database (connected through Vercel) | janabdala |
| Vercel Blob | the images | janabdala  |

<table width="100%"><tr></tr><tr><td>

**Guidance.** The second table has one row for each of the six responsibilities. Keep the six names
in the first column as they are:
- **Content:** the pages and the records stay right.
- **Access:** someone decides who gets an account, and removes an account that is no longer needed.
- **Updates:** someone applies security fixes to the software the site is built from.
- **Monitoring:** someone notices when the site or a form stops working.
- **Backup and restore:** a copy of the database exists, and someone has tried to put it back.
- **Ownership:** the accounts that hold the code, the live site and the database belong to the
  organisation.

In each row, write the owner as a role, who can log in to do it, and the date it was last tested, or
"never". When nobody owns it yet, write "No role yet" and name the gap. "A copy of the database
exists" is done. "The copy was restored on test data on 3 May 2026" is tested.

**Example of the row Content:** owner: the events coordinator. Who can log in: the coordinator and
one librarian, as editors in `/admin`. Last tested: 12 May 2026, when the coordinator added an event
without help.

</td></tr></table>

| Responsibility | Owner (a role) | Who can log in | Last tested |
| --- | --- | --- | --- |
| Content | The site administrator | Only the administrator (janabdala) can log in and manage content through `/admin`. | 9 December 2026, when the administrator confirmed that topics can be edited. |
| Access | The site administrator | Only the administrator (janabdala) can log in using their email address and password. |  9 December 2026, when the administrator successfully logged in. |
| Updates | The development team | The team members and professor have access to the GitHub repository. Only janabdala has access to the Vercel project as Owner | Never - the security update process has not been tested. |
| Monitoring | The site administrator | Only janabdala can access Vercel Analytics and Logs. | Never - the monitoring process has not been tested. |
| Backup and restore | The site administrator | Only janabdala has access to Neon through Vercel. | Never - restoring a database backup has not been tested. |
| Ownership | The project administrator | Team members and the professor can access GitHub. Only janabdala owns the Vercel project and its connected storage. | 9 December 2026, when account access and project ownership were checked. |

<table width="100%"><tr></tr><tr><td>

**Guidance.** One line for each of the three points below is enough.

**Example:** The events coordinator and one librarian add and change events and speakers in
`/admin`. The coordinator makes the account of a new editor. A new field or a new page needs a
developer.

</td></tr></table>

- **Who edits which content in `/admin`:** The administrator manages the website content and records through the admin dashboard.
- **How a new editor gets an account:** A new user can be created through Users > Create New in the admin dashboard by entering an email address and password. Currently, only janabdala has an account.
- **What needs a developer:** Changes to the website structure, functionality, database schema and new features require a developer.

## Left out, and in which order

1. Fix the CI/build errors: The automated checks on `main` reported errors. A teammate with access to the build logs must investigate and fix them. Without this, future updates may fail or introduce problems.

2. Show the tutor for each session (R10): Students can currently see the subject, time and available places, but not the tutor. Without this, students cannot see who will teach the session before booking.

3. Add links from tutors to their subjects (R9): Students can navigate from a subject to its tutors, but not from a tutor to the subjects they teach. Without this, students cannot easily explore all subjects offered by a tutor.

4. Make filtered session lists shareable (R8): Students cannot bookmark or share a filtered list, and the Back button does not restore the selected filter. Without this, students must select their subject again.

5. Add an optional tutor preference: The user test showed that students may want to choose a preferred tutor when booking. Without this, students cannot indicate which tutor they would prefer.

6. Improve contact and admin role management: The test report mentions contact and admin role clean-up as future improvements. Without this, managing contact information and administrator responsibilities may remain unclear.

7. Test on real mobile devices and with a screen reader: These tests have not been completed. Without them, accessibility or layout problems may remain unnoticed.

- **What does not work yet, or could break:** Requirements R8, R9 and R10 are not fully implemented. CI/build checks on `main` reported errors that still need investigation. Real mobile device and screen reader testing have not been completed. The security update process, monitoring and database backup restoration have also not been tested.

- **What to do about it:** First, investigate and fix the CI/build errors. Then implement the missing requirements and test them using `docs/requirements.md`. Test the booking process on a real mobile device and with a screen reader. Finally, verify the security update process, monitoring and database backup restoration before handing over the website.

## How you will know it works

- **Successful bookings:** Check the number of bookings in `/admin` every week. If 0 bookings are recorded in 7 days, test the booking form on the live website.

- **Website availability:** Check the live website and `/admin` once a week. If either page fails to load 1 time, investigate the issue using Vercel Logs.

- **Build checks:** Check the CI/build results on GitHub after every pull request. If 1 required check fails, investigate the error and do not merge until the problem is resolved.

## How to run, change and deploy the site safely

- On your own computer: `docs/guides/local-setup.md`.
- Nothing different.
- A change reaches the live site through `main`. Never use Vercel's "Promote to Production": use Redeploy, and check that the build log shows `MIGRATIONS: verified committed migrations`.
- **How a change goes live:** A change to the code goes live through a branch and a pull request with its preview and its AI note. Its author waits for the starter's checks, reads what they say, and merges it into `main`.
- **How we go back:** To go back to the version before, use **Revert** on the merged pull request on GitHub. It opens a new pull request that undoes the change: merge it like any other, so that its build runs. A revert leaves the database as it is: a migration that has already run stays.
