
import Link from 'next/link'

const LINKS = [
  { href: '/subjects', label: 'Subjects' },
  { href: '/tutors', label: 'Tutors' },
  { href: '/clinics', label: 'Tutoring Sessions' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
]

export function Footer() {
  return (
    <footer className="mt-section bg-indigo-950 text-white">
      <div className="mx-auto grid max-w-page gap-10 px-gutter py-12 sm:grid-cols-[2fr_1fr]">
        <div className="grid content-start gap-4">
          <Link
            href="/"
            className="w-fit font-heading text-2xl font-black text-white no-underline"
          >
            Study<span className="text-orange-400">Buddy</span>
          </Link>

          <p className="max-w-[38ch] leading-relaxed text-indigo-200">
            Learn together. Achieve more. Find the support you need to succeed
            in your university studies.
          </p>
        </div>

        <nav aria-label="Footer" className="grid content-start gap-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-orange-400">
            Quick links
          </h2>

          <ul className="grid gap-2">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-indigo-100 no-underline transition-colors hover:text-orange-400"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-violet-800 pt-6 sm:col-span-2">
          <p className="text-sm leading-relaxed text-indigo-300">
            StudyBuddy is a fictional example site for the course Building
            better websites. Team code: T12-UT6N.
          </p>
          <p className="mt-2 text-xs text-indigo-400">
            © {new Date().getFullYear()} StudyBuddy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
