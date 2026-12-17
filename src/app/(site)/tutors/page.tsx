
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { FramedCard } from '@/components/site/FramedCard'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Our Tutors',
  description: 'Meet the student tutors at StudyBuddy.',
}

export default async function TutorsPage() {
  const payload = await getPayload({ config })

  const tutors = (
    await payload.find({
      collection: 'tutors',
      sort: 'name',
      limit: 50,
      depth: 1,
    })
  ).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Meet our tutors"
        intro="Our student tutors understand the challenges of university life. Get to know the people who can help you with your courses."
      />

      {tutors.length === 0 ? (
        <p>There are currently no tutors available.</p>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {tutors.map((tutor) => (
            <li key={tutor.id}>
              <FramedCard
                title={tutor.name}
                accent="coral"
                headingLevel="h2"
              >
                <p>{tutor.bio}</p>
                <p className="font-semibold">Subjects:</p>
                {Array.isArray(tutor.subjects) && tutor.subjects.length > 0 ? (
                  <ul className="list-disc pl-6">
                                        {tutor.subjects.map((subject) =>
                      typeof subject === 'number' ? (
                        <li key={subject}>Subject</li>
                      ) : (
                        <li key={subject.id}>
                          <Link href="/subjects">{subject.name}</Link>
                        </li>
                      ),
                    )}
                  </ul>
                ) : (
                  <p>Subject information coming soon.</p>
                )}
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
