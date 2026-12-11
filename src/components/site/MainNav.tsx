
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/clinics', label: 'Tutoring Sessions' },
  { href: '/subjects', label: 'Subjects' },
  { href: '/tutors', label: 'Tutors' },
  { href: '/contact', label: 'Contact' },
]

const ACCOUNT_LINK = { href: '/account', label: 'My bookings' }
const LOGIN_LINK = { href: '/account/login', label: 'Log in' }

function currentFor(href: string, pathname: string): 'page' | 'true' | undefined {
  if (pathname === href) return 'page'
  if (href === '/') return undefined
  if (pathname.startsWith(`${href}/`)) return 'true'
  return undefined
}

export function MainNav({
  account = false,
  loggedIn = false,
}: {
  account?: boolean
  loggedIn?: boolean
}) {
  const pathname = usePathname() ?? ''
  const links = account ? [...LINKS, loggedIn ? ACCOUNT_LINK : LOGIN_LINK] : LINKS

  return (
    <nav aria-label="Main">
      <ul className="flex flex-wrap gap-x-1 gap-y-2">
        {links.map(({ href, label }) => {
          const current = currentFor(href, pathname)

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current}
                className={cn(
                  'flex min-h-11 items-center rounded-xl px-3 font-semibold no-underline transition-colors focus-visible:outline-offset-4',
                  current
                    ? 'bg-orange-400 text-indigo-950 font-bold'
                    : 'border border-transparent text-white hover:bg-violet-900 hover:text-orange-300',
                )}
              >
                {label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
