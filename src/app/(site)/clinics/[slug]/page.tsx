
import { randomUUID } from 'node:crypto'
import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { BookingForm } from '@/components/site/BookingForm'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { ParentLink } from '@/components/site/ParentLink'
import { formatSlotTime, formatWhen } from '@/lib/format'
import { membersAreaOn, signedInMember } from '@/lib/membersArea'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findClinic = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'clinics',
    where: { slug: { equals: slug } },
    depth: 0,
    limit: 1,
    joins: false,
  })
  return found.docs[0]
})

function getClinicImage(name: string) {
  const subject = name.toLowerCase()

  if (subject.includes('math')) {
    return {
      src: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=900',
      alt: 'Mathematics notes and equations',
    }
  }

  if (subject.includes('account')) {
    return {
      src: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=900',
      alt: 'Accounting documents and calculator',
    }
  }

  if (subject.includes('statistic')) {
    return {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900',
      alt: 'Statistics and data analysis',
    }
  }

  if (subject.includes('econom')) {
    return {
      src: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900',
      alt: 'Economics and financial market data',
    }
  }

  return null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const clinic = await findClinic((await params).slug)
  if (!clinic) return {}
  return { title: clinic.name, description: clinic.summary }
}

export default async function ClinicPage({ params }: Props) {
  const clinic = await findClinic((await params).slug)
  if (!clinic) notFound()

  const payload = await getPayload({ config })

  const upcoming = await payload.find({
    collection: 'timeSlots',
    where: {
      clinic: { equals: clinic.id },
      startsAt: { greater_than: new Date().toISOString() },
    },
    sort: 'startsAt',
    depth: 0,
    limit: 100,
    joins: false,
  })

  const booked =
    upcoming.docs.length === 0
      ? { docs: [] }
      : await payload.find({
          collection: 'bookings',
          where: { timeSlot: { in: upcoming.docs.map((slot) => slot.id) } },
          select: { timeSlot: true },
          depth: 0,
          pagination: false,
          overrideAccess: true,
        })

  const taken = new Map<number, number>()

  for (const booking of booked.docs) {
    const slotId = booking.timeSlot as number
    taken.set(slotId, (taken.get(slotId) ?? 0) + 1)
  }

  const slots = upcoming.docs.map((slot) => ({
    id: slot.id,
    label: formatSlotTime(slot.startsAt),
    placesLeft: Math.max(0, slot.places - (taken.get(slot.id) ?? 0)),
  }))

  const allFull = slots.length > 0 && slots.every((slot) => slot.placesLeft === 0)

  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  const member = membersAreaOn()
    ? await signedInMember(payload, await headers())
    : null

  return (
    <article className="pb-6">
      <ParentLink
        href="/clinics"
        label="Tutoring Sessions"
        current={clinic.name}
      />

      <PageTitle
        title={clinic.name}
        intro="Choose a tutoring session and book your place here."
        image={getClinicImage(clinic.name)}
        className="mt-3 sm:mt-4"
      />

      <div className="grid gap-block lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
        <section
          aria-labelledby="facts"
          className="framed grid gap-4 p-6 offset-coral lg:col-start-2 lg:row-start-1"
        >
          <h2 id="facts" className="text-xl">
            Session details
          </h2>

          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2">
            <dt className="text-ink-soft">When</dt>
            <dd className="font-semibold">{formatWhen(clinic)}</dd>

            {facts.place && (
              <>
                <dt className="text-ink-soft">Place</dt>
                <dd className="min-w-0 font-semibold [overflow-wrap:anywhere]">
                  {facts.place}
                </dd>
              </>
            )}
          </dl>
        </section>

        <div className="grid content-start gap-block lg:col-start-1 lg:row-start-1">
          <section aria-labelledby="about" className="grid gap-3">
            <h2 id="about" className="text-2xl">
              About this session
            </h2>
            <p className="max-w-(--container-reading)">{clinic.summary}</p>
          </section>

          <section
            aria-labelledby="book"
            className="framed grid gap-5 p-5 offset-coral sm:p-8"
          >
            <h2 id="book" className="text-2xl">
              Book your place
            </h2>

            {slots.length === 0 ? (
              <Notice tone="warning" label="No sessions available">
                <p>There are no upcoming sessions yet. Check back soon.</p>
              </Notice>
            ) : allFull ? (
              <Notice tone="warning" label="Fully booked">
                <p className="font-semibold">
                  All places in this session have been booked.
                </p>
                <p>
                  Check this page again later: a place may become available if
                  someone cancels.
                </p>
              </Notice>
            ) : (
              <BookingForm
                clinic={clinic.slug}
                slots={slots}
                requestId={randomUUID()}
                member={
                  member && {
                    name: member.name ?? '',
                    email: member.email,
                  }
                }
              />
            )}
          </section>
        </div>
      </div>
    </article>
  )
}
