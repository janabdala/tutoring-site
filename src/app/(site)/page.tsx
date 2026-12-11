
import { ButtonLink } from '@/components/site/ButtonLink'

export default function HomePage() {
  return (
    <main className="grid gap-12 py-10">
      <section className="grid gap-6 rounded-3xl bg-indigo-950 px-8 py-12 text-white sm:px-14 sm:py-16">
        <p className="font-semibold uppercase tracking-widest text-orange-400">
          Welcome to StudyBuddy
        </p>

        <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">
          Learn together.
          <span className="block text-violet-300">Achieve more.</span>
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-indigo-100">
          University life can be challenging. StudyBuddy helps you find
          student tutors, explore your subjects and join tutoring sessions
          to build confidence and achieve your academic goals.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <ButtonLink href="/clinics" size="lg">
            Find tutoring sessions
          </ButtonLink>
          <ButtonLink href="/subjects" size="lg">
            Explore subjects
          </ButtonLink>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        <div className="grid content-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-3xl font-bold text-violet-600">01</div>
          <h2 className="text-xl font-bold text-indigo-950">
            Explore subjects
          </h2>
          <p className="text-slate-600">
            Find support in mathematics, accounting, statistics and economics.
            Discover the courses for which tutoring is available.
          </p>
          <ButtonLink href="/subjects" className="w-fit">
            Browse subjects
          </ButtonLink>
        </div>

        <div className="grid content-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-3xl font-bold text-violet-600">02</div>
          <h2 className="text-xl font-bold text-indigo-950">
            Meet our tutors
          </h2>
          <p className="text-slate-600">
            Get to know fellow students who are ready to share their knowledge
            and help you understand challenging topics.
          </p>
          <ButtonLink href="/tutors" className="w-fit">
            Meet the tutors
          </ButtonLink>
        </div>

        <div className="grid content-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="text-3xl font-bold text-violet-600">03</div>
          <h2 className="text-xl font-bold text-indigo-950">
            Book a session
          </h2>
          <p className="text-slate-600">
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
