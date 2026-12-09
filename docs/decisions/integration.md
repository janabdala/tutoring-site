# Decision: an integration

Whether the site connects to another service, and to which. Its reader comes later, with one
question: can I change this, and what happens if I do?

## The question

- **The question:** Do we show a map of where the tutoring sessions take place, and from which service?
- **The need or requirement behind it:** First-year students need to find the room before a session (R18 in docs/requirements.md). In this practice project, the place is an example location, and the contact page says so.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No integration | The place as text on the contact page. It costs nothing and sends no data to anyone. | A student must look up the way in another app. |
| A map from OpenStreetMap | A map with a marker on the contact page. It needs no account and no key: the embed code comes from the Share button on openstreetmap.org. | The internet address of each user reaches openstreetmap.org when the map loads. |
| E-mail confirmations (Resend) | A confirmation e-mail after a booking. | An account and a key. Our site only uses addresses that end in .example, so no real person would receive the e-mails. |
| A chat window (tawk.to) | Instant answers to students' questions. | Someone must answer during the day, and a provider's script does not work in our starter as it is. |

## The decision

- **We chose:** A map from OpenStreetMap on the contact page.
- **What we installed, and where its settings are:** An OpenStreetMap iframe in src/app/(site)/contact/page.tsx. The place is set in the iframe's bbox and marker numbers. The privacy page names the service.
- **How we checked that it does what we expected:** We opened the contact page on the live site on a laptop and at phone width. The map shows the marker on the library, and the page says it is an example location.
- **Who took part in the decision:** The whole team.

## Why

- **Why we chose it:**
  - The embed needs no account and no key. OpenStreetMap's wiki says you copy an HTML snippet from the Share sidebar, and the starter has a recipe for it.
  - OpenStreetMap's wiki says its data is free to use, also for educational purposes, if OpenStreetMap is credited.
  - The other options need an account, a real e-mail address or a person who answers.
- **What this evidence cannot tell us:** How many students would use the map, and whether they already know the building. We will ask in the usability test. We did not read OpenStreetMap's Tile Usage Policy in full; our site has few users, but the policy exists.

## Consequences

- **The accounts it needs, and its cost in money and in time:** No account and no money. Time: one small pull request and one change on the privacy page.
- **Who maintains it:** The team member who holds releases and repository, because the map's code is in the contact page's file.
- **What we give up:** Only a basic map with one marker. We depend on openstreetmap.org being available.
- **How we could leave the service later:** Delete the map from the contact page and the sentence about it on the privacy page.
- **The personal data that leaves our site, and whether it needs a cookie banner:** The internet address of each user reaches openstreetmap.org when the map loads; OpenStreetMap's privacy policy says it stores network access data such as IP addresses. Our privacy page says so. On 9 December 2026 we loaded the contact page in a private window and the browser showed no cookies from openstreetmap.org, so we added no cookie banner.
- **What happens to our site when the service is down:** The contact page still shows the place as text, because the text comes from our own site facts and not from the map.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| OpenStreetMap wiki: Map Usage | https://wiki.openstreetmap.org/wiki/Map_Usage | 9 December 2026 |
| OpenStreetMap wiki: Export (the Share button and its HTML) | https://wiki.openstreetmap.org/wiki/Export | 9 December 2026 |
| OpenStreetMap Foundation: Privacy Policy | https://osmfoundation.org/wiki/Privacy_Policy | 9 December 2026 |

## Review when

We review it when the place of the sessions changes, when the map stops loading on the live site, or when the site gets many users.
