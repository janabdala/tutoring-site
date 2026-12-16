
import type { Payload } from 'payload'

// StudyBuddy uses its own content, managed through /admin.
// StudyBuddy content is managed through the admin panel.

export const ADD_EXAMPLE_CONTENT = false

export type SeedResult = {
  created: number
  skipped: number
}

export const NO_BLOB_STORE_MESSAGE =
  'Images cannot be stored because this Vercel project has no Blob store connected.'

// StudyBuddy records are managed in /admin.
// Do not recreate or overwrite existing database records.
export async function seed(
  _payload: Payload,
  _options: { env?: Record<string, string | undefined> } = {},
): Promise<SeedResult> {
  return {
    created: 0,
    skipped: 0,
  }
}
