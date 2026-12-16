import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Subjects',
  description: 'Explore the university subjects available on StudyBuddy.',
}

function getSubjectImage(name: string) {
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
      alt: 'Statistical data and graphs',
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

function tutorHasSubject(
  tutorSubjects: unknown,
  subjectId: string | number,
): boolean {
  if (!Array.isArray(tutorSubjects)) return false

  return tutorSubjects.some((item) => {
    if (typeof item === 'string' || typeof item === 'number') {
      return String(item) === String(subjectId)
    }
    if (item && typeof item === 'object' && 'id' in item) {
      return String((item as { id?: unknown }).id) === String(subjectId)
    }
    return false
  })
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

  const tutors = (
    await payload.find({
      collection: 'tutors',
      sort: 'name',
      limit: 100,
      depth: 1,
    })
  ).docs

  return (
    <div className="pb-6">
      <PageTitle
        title="Explore our subjects"
        intro="Find support for your university courses. StudyBuddy connects you with fellow students who can help you understand difficult topics and prepare for exams."
      />

    {subjects.length === 0 ? (
        <p>There are currently no subjects available.</p>
      ) : (
        <ul aria-label="Subjects list" className="grid gap-6 sm:grid-cols-2">
          {subjects.map((subject) => {
            const image = getSubjectImage(subject.name)
            const matchedTutors = tutors.filter((tutor) =>
              tutorHasSubject(tutor.subjects, subject.id),
            )
            const slugValue =
              typeof subject.slug === 'string' && subject.slug.length > 0
                ? subject.slug
                : ''
            const sessionsHref = slugValue
              ? `/clinics?subject=${encodeURIComponent(slugValue)}`
              : '/clinics'

            return (
              <li key={subject.id}>
                <FramedCard
                  title={subject.name}
                  accent="coral"
                  headingLevel="h2"
                >
                  {image && (
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="mb-4 h-48 w-full rounded-xl object-cover"
                      loading="lazy"
                    />
                  )}
                  <p>{subject.description}</p>

                  <div>
                    <p className="font-semibold">Tutors:</p>
                    {matchedTutors.length > 0 ? (
                      <ul className="list-disc pl-6">
                        {matchedTutors.map((tutor) => (
                          <li key={tutor.id}>{tutor.name}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>Tutor information coming soon.</p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <ButtonLink href={sessionsHref} className="w-fit">
                      View sessions &amp; book
                    </ButtonLink>
                    <ButtonLink href="/tutors" className="w-fit">
                      Meet tutors
                    </ButtonLink>
                  </div>
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
