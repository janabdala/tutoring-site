import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { slug } from './fields'

export const Tutors: CollectionConfig = {
  slug: 'tutors',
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
      name: 'bio',
      type: 'textarea',
      required: true,
    },
    {
      name: 'email',
      type: 'text',
      required: true,
    },
    {
  name: 'subjects',
  type: 'relationship',
  relationTo: 'subjects',
  hasMany: true,
  required: true,
},
  ],
}