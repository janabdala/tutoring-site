# Decision: analytics

Whether the site measures how it is used, and with which tool. Its reader comes later, with one
question: can I change this, and what happens if I do? The starter's
analytics are off until `NEXT_PUBLIC_ANALYTICS` names a tool; see `src/lib/analytics.ts`.

## The question

- **The question:** Do we measure how users use StudyBuddy, and with which tool?
- **The need or requirement behind it:** We want to know how many users open the sessions page and how many go on to book a place (R1 and R7 in docs/requirements.md). The tutors also need to know how many students come. We must choose now, because analytics is part of the final hand-in.

## Options considered

| Option | What it would give | What it would cost |
| --- | --- | --- |
| No analytics | It costs nothing and collects nothing. | We cannot see whether users open the sessions page or start a booking. |
| Vercel Web Analytics | Page views per page, switched on with a setting. The starter already holds the code and our site is hosted on Vercel. | A limit of 50,000 events per month on the free plan, and the free plan is for non-commercial use only. |

## The decision

- **We chose:** Vercel Web Analytics.
- **What we installed, and where its settings are:** A file .env.production in the root of the repository with the line NEXT_PUBLIC_ANALYTICS=vercel, and Web Analytics enabled on the Analytics tab of the Vercel project by the owner of the project.
- **How we checked that it does what we expected:** On 10 December 2026 we opened the live site in Google Chrome without an ad blocker, with the Network tab of the developer tools open. script.js loaded once, on the first page. When we clicked through several pages, a request named view appeared for each page.
- **Who took part in the decision:** The whole team.

## Why

- **Why we chose it:** It needs no second account, because the site already runs on Vercel. It needs one setting and one switch, and no extra code. We read Vercel's pages on pricing and on the free plan: the free plan includes 50,000 events per month, and a student project has far fewer. Vercel states on its privacy page that Web Analytics uses no cookies.
- **What this evidence cannot tell us:** How many users we will really get, and why a user does or does not book. Our test only shows that page views leave the browser.

## Consequences

- **Its cost in money and in time:** No money on the free plan. Time: one small pull request and one switch in Vercel.
- **Who maintains it:** The owner of the Vercel project, because only the owner can open the analytics dashboard.
- **What we give up:** We only use page views and set up no custom events, so we cannot count saved bookings. On the free plan, collection pauses when the limit is passed and can resume after 7 days.
- **How we could leave the tool later:** Remove the line from .env.production and switch Web Analytics off on the Analytics tab of the Vercel project.
- **The data it collects about our users, and whether it needs a cookie banner:** Page views with data such as the browser and its version and the type of device. Vercel states that it uses no cookies, so we added no cookie banner. Our privacy page says that the site uses analytics.

## Facts read on

| Page | Its link | Read on |
| --- | --- | --- |
| Vercel: Web Analytics limits and pricing | https://vercel.com/docs/analytics/limits-and-pricing | 10 December 2026 |
| Vercel: Hobby plan | https://vercel.com/docs/plans/hobby | 10 December 2026 |
| Vercel: Web Analytics privacy and compliance | https://vercel.com/docs/analytics/privacy-policy | 10 December 2026 |

## Review when

We review it when the site passes 50,000 events per month, when we leave the free plan, or when we want to count saved bookings.
