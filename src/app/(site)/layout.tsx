
import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import './globals.css'

// Hanken Grotesk, free to share (SIL Open Font Licence).
const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-hanken-grotesk',
})

export const metadata: Metadata = {
  title: 'StudyBuddy',
  description:
    'StudyBuddy: tutoring sessions for university students. A fictional example site for the course Building better websites.',
}

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={hanken.variable}>
      <body className="flex min-h-screen flex-col">
        <Header />
        {/* tabIndex -1: allows the skip link to move keyboard focus here. */}
        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-page flex-1 px-gutter focus:outline-none"
        >
          {children}
        </main>
        <Footer />
        {/* Vercel Web Analytics, only enabled when NEXT_PUBLIC_ANALYTICS is "vercel". */}
        {process.env.NEXT_PUBLIC_ANALYTICS === 'vercel' && <Analytics />}
      </body>
    </html>
  )
}
