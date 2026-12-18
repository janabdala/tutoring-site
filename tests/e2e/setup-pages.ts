import { getPayload } from 'payload'
import config from '../../src/payload.config'
import { e2eSiteDatabaseProblem } from './databaseGuard'

async function main() {
  const problem = await e2eSiteDatabaseProblem(process.env)

  if (problem) {
    throw new Error(problem)
  }

  const payload = await getPayload({
    config,
    disableOnInit: true,
  })

  const pages = [
    {
      title: 'Contact',
      slug: 'contact',
      intro: 'Contact StudyBuddy for more information.',
    },
    {
      title: 'Privacy',
      slug: 'privacy',
      intro: 'Information about privacy on StudyBuddy.',
    },
  ]

  for (const page of pages) {
    const existing = await payload.find({
      collection: 'pages',
      where: {
        slug: { equals: page.slug },
      },
      limit: 1,
    })

    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'pages',
        data: page,
      })

      console.log(`Created ${page.slug}`)
    }
  }

  await payload.destroy()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
