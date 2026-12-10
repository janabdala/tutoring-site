
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Tutoring Sessions',
  description: 'Find and book tutoring sessions for your university courses.',
}

export default async function SessionsPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string | string[] }>
}) {
  const params = await searchParams
  const requestedSubject =
    typeof params.subject === 'string' ? params.subject : ''

  const payload = await getPayload({ config })

  const subjects = (
    await payload.find({
      collection: 'subjects',
      sort: 'name',
      limit: 50,
    })
  ).docs

  const subject =
    subjects.find((item) => item.slug === requestedSubject) ?? null

  const sessions = (
    await payload.find({
      collection: 'clinics',
      sort: '-createdAt',
      depth: 0,
      limit: 20,
      where: subject
        ? {
            specificSubject: {
              equals: subject.id,
            },
          }
        : undefined,
    })
  ).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Tutoring Sessions"
        intro="Find the right tutoring session, meet fellow students and get help with your university courses."
      />

      <form method="get" className="mb-6 flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <label htmlFor="subject" className="font-semibold">
            Filter by subject
          </label>
          <select
            id="subject"
            name="subject"
            defaultValue={subject?.slug ?? ''}
            className="min-h-11 rounded-control border-2 border-ink bg-white px-3 text-ink"
          >
            <option value="">All subjects</option>
            {subjects.map((item) => (
              <option key={item.id} value={item.slug}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="min-h-11 rounded-control bg-ink px-4 font-semibold text-white"
        >
          Apply filter
        </button>
      </form>

      <p className="mb-4 font-semibold" aria-live="polite">
        Showing {sessions.length}{' '}
        {sessions.length === 1 ? 'session' : 'sessions'}
        {subject ? ` for ${subject.name}` : ''}.
      </p>

      {sessions.length === 0 ? (
        <Notice tone="warning" label="No sessions found" className="max-w-3xl">
          <p>
            {subject
              ? `There are currently no tutoring sessions for ${subject.name}.`
              : 'Tutoring sessions are coming soon!'}
          </p>
          {subject && (
            <ButtonLink href="/clinics" className="w-fit">
              Show all sessions
            </ButtonLink>
          )}
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {sessions.map((session) => (
            <li key={session.id} className="grid">
              <FramedCard
                title={session.name}
                href={`/clinics/${session.slug}`}
                accent="coral"
                headingLevel="h2"
              >
                <p className="font-semibold">{formatWhen(session)}</p>
                <p>{session.summary}</p>
                <ButtonLink
                  href={`/clinics/${session.slug}`}
                  className="w-fit"
                >
                  Book this session
                </ButtonLink>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
