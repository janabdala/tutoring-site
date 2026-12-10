
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { FramedCard } from '@/components/site/FramedCard'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Subjects',
  description: 'Explore the university subjects available on StuddyBuddy.',
}

export default async function SubjectsPage() {
  const payload = await getPayload({ config })

  const subjects = (
    await payload.find({
      collection: 'subjects',
      sort: 'name',
      limit: 50,
    })
  ).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Explore our subjects"
        intro="Find support for your university courses. StuddyBuddy connects you with fellow students who can help you understand difficult topics and prepare for exams."
      />

      {subjects.length === 0 ? (
        <p>There are currently no subjects available.</p>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {subjects.map((subject) => (
            <li key={subject.id}>
              <FramedCard
                title={subject.name}
                accent="coral"
                headingLevel="h2"
              >
                <p>{subject.description}</p>
              </FramedCard>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
