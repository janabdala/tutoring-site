
import { ButtonLink } from '@/components/site/ButtonLink'

export default function HomePage() {
  return (
    <main className="grid gap-12 py-10">
      <section className="grid gap-6 rounded-2xl bg-blue-50 p-8 sm:p-14">
        <p className="font-semibold uppercase tracking-wide text-blue-700">
          Welcome to StuddyBuddy
        </p>

        <h1 className="max-w-3xl text-4xl font-bold sm:text-6xl">
          Learn together. Achieve more.
        </h1>

        <p className="max-w-2xl text-lg">
          University life can be challenging. StuddyBuddy helps you find
          student tutors, explore your subjects and join tutoring sessions
          to build confidence and achieve your academic goals.
        </p>

        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/clinics" size="lg">
            Find tutoring sessions
          </ButtonLink>
          <ButtonLink href="/subjects" size="lg">
            Explore subjects
          </ButtonLink>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <div className="framed grid content-start gap-3 p-6">
          <h2 className="text-xl font-bold">Explore subjects</h2>
          <p>
            Find support in mathematics, accounting, statistics and economics.
            Discover the courses for which tutoring is available.
          </p>
          <ButtonLink href="/subjects" className="w-fit">
            Browse subjects
          </ButtonLink>
        </div>

        <div className="framed grid content-start gap-3 p-6">
          <h2 className="text-xl font-bold">Meet our tutors</h2>
          <p>
            Get to know fellow students who are ready to share their knowledge
            and help you understand challenging topics.
          </p>
          <ButtonLink href="/tutors" className="w-fit">
            Meet the tutors
          </ButtonLink>
        </div>

        <div className="framed grid content-start gap-3 p-6">
          <h2 className="text-xl font-bold">Book a session</h2>
          <p>
            Choose a tutoring session that fits your needs and reserve your
            place in just a few steps.
          </p>
          <ButtonLink href="/clinics" className="w-fit">
            View sessions
          </ButtonLink>
        </div>
      </section>
    </main>
  )
}
