
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { TrackStep } from '@/components/site/TrackStep'
import { BOOKING_CONFIRMATION } from '@/content/campus-cycle'
import { formatSlotTime } from '@/lib/format'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'
import { bookingIdFromRef } from '@/tasks/book-slot/receipt'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Booking confirmation',
  robots: { index: false },
}

type Props = {
  params: Promise<{ slug: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function BookedPage({ params, searchParams }: Props) {
  const payload = await getPayload({ config })
  const { slug } = await params

  const clinic = (
    await payload.find({
      collection: 'clinics',
      where: { slug: { equals: slug } },
      depth: 0,
      limit: 1,
      joins: false,
    })
  ).docs[0]

  if (!clinic) notFound()

  const id = bookingIdFromRef((await searchParams).ref)

  const booking =
    id === null
      ? null
      : await payload.findByID({
          collection: 'bookings',
          id,
          depth: 0,
          select: { timeSlot: true, member: true },
          overrideAccess: true,
          disableErrors: true,
        })

  const slotId =
    typeof booking?.timeSlot === 'number' ? booking.timeSlot : null

  const slot =
    slotId === null
      ? null
      : await payload.findByID({
          collection: 'timeSlots',
          id: slotId,
          depth: 0,
          joins: false,
          disableErrors: true,
        })

  const confirmed = slot !== null && slot.clinic === clinic.id

  if (!confirmed) {
    return (
      <div className="pb-6">
        <PageTitle title="Booking confirmation" tone="yellow" />
        <Notice tone="warning" label="Please note" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">
                    We can&apos;t show this booking confirmation.
          </p>
          <p>
            The link may be incomplete or out of date. The tutoring session
            page shows available times and places.
          </p>
          <ButtonLink
            href={`/clinics/${clinic.slug}`}
            variant="secondary"
            className="mt-2 w-fit"
          >
            Back to the session
          </ButtonLink>
        </Notice>
      </div>
    )
  }

  const facts = await payload.findGlobal({
    slug: 'site-facts',
    depth: 0,
  })

  const member = membersAreaOn()
    ? await signedInMember(payload, await headers())
    : null

  const inAccount = member !== null && booking?.member === member.id

  return (
    <div className="pb-6">
      <TrackStep event="booking_saved" once={String(id)} />

      <PageTitle title="Booking confirmed!" />

      <div className="grid max-w-3xl gap-block">
        <Notice tone="success" label="Success" role="status">
          <p className="font-semibold">{BOOKING_CONFIRMATION}</p>
          {inAccount && (
            <p>
              This booking is in your account.{' '}
              <Link href="/account">My bookings</Link>
            </p>
          )}
        </Notice>

        <section
          aria-labelledby="booking"
          className="framed grid gap-4 p-6 offset-mint"
        >
          <h2 id="booking" className="text-xl">
            Your booking
          </h2>

          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-ink-soft">Tutoring session</dt>
            <dd className="min-w-0 font-semibold [overflow-wrap:anywhere]">
              {clinic.name}
            </dd>

            <dt className="text-ink-soft">Time</dt>
            <dd className="font-semibold">
              {formatSlotTime(slot.startsAt)}
            </dd>

            {facts.place && (
              <>
                <dt className="text-ink-soft">Location</dt>
                <dd className="min-w-0 font-semibold [overflow-wrap:anywhere]">
                  {facts.place}
                </dd>
              </>
            )}
          </dl>
        </section>

        <div className="flex flex-wrap gap-3">
          <ButtonLink
            href={`/clinics/${clinic.slug}`}
            variant="secondary"
          >
            Back to the session
          </ButtonLink>

          <ButtonLink href="/" variant="quiet">
            Home
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}
