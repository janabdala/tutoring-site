
import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { slug } from './fields'

export const Subjects: CollectionConfig = {
  slug: 'subjects',
  admin: {
    useAsTitle: 'name',
  },
  access: publicContent,
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    slug,
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'tutors',
      type: 'join',
      collection: 'tutors',
      on: 'subjects',
    },
    {
      name: 'clinics',
      type: 'join',
      collection: 'clinics',
      on: 'specificSubject',
    },
  ],
}
