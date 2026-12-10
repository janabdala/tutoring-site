
import type { Metadata } from 'next'
import { ButtonLink } from '@/components/site/ButtonLink'
import { PageTitle } from '@/components/site/PageTitle'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn more about StudyBuddy and our approach to peer tutoring.',
}

export default function AboutPage() {
  return (
    <div className="grid gap-10 pb-8">
      <PageTitle
        title="About StudyBuddy"
        intro="Making university life easier through peer learning, shared knowledge and academic support."
      />

      <section className="grid max-w-3xl gap-4">
        <h2 className="text-2xl font-bold">Our mission</h2>
        <p>
          StudyBuddy is a peer tutoring platform designed to help university
          students support one another. We believe that learning becomes easier
          when students can share their knowledge, experiences and study
          strategies.
        </p>
        <p>
          Our goal is to make academic support more accessible and to create
          opportunities for students to learn together in a welcoming
          environment.
        </p>
      </section>

      <section className="grid max-w-3xl gap-4">
        <h2 className="text-2xl font-bold">Who is StudyBuddy for?</h2>
        <p>
          StudyBuddy is designed for university students who want extra help
          with challenging courses, as well as students who enjoy explaining
          subjects and sharing what they know.
        </p>
        <p>
          Whether you need help preparing for an exam or want to strengthen
          your understanding of a topic, you can explore the available
          tutoring sessions and find support that suits your needs.
        </p>
      </section>

      <section className="grid max-w-3xl gap-4">
        <h2 className="text-2xl font-bold">How it works</h2>
        <ol className="grid list-decimal gap-3 pl-6">
          <li>Explore the subjects and tutoring sessions available.</li>
          <li>Choose a session that matches the course you need help with.</li>
          <li>Check the date, time and available places.</li>
          <li>Enter your details and reserve your place.</li>
        </ol>
      </section>

      <section className="grid max-w-3xl gap-4 rounded-2xl bg-blue-50 p-6">
        <h2 className="text-2xl font-bold">Ready to learn together?</h2>
        <p>
          Discover our tutoring sessions and take the next step towards
          feeling more confident in your studies.
        </p>
        <ButtonLink href="/clinics" className="w-fit">
          Explore tutoring sessions
        </ButtonLink>
      </section>
    </div>
  )
}
