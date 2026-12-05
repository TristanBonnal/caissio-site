import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string(),
  updated: z.string().optional(),
  cover: z.string().optional(),
  translationKey: z.string(),
  // 3 to 5 key points answering the title, shown before the body (seo-foundations D4).
  takeaways: z.array(z.string().max(160)).min(3).max(5),
})

const pageSchema = z.object({
  title: z.string(),
  updated: z.string(),
})

function blogCollection(locale: string) {
  return defineCollection({ type: 'page', source: { include: `blog/${locale}/*.md`, prefix: '' }, schema: blogSchema })
}

function pagesCollection(locale: string) {
  return defineCollection({ type: 'page', source: { include: `pages/${locale}/*.md`, prefix: '' }, schema: pageSchema })
}

export default defineContentConfig({
  collections: {
    blog_fr: blogCollection('fr'),
    blog_en: blogCollection('en'),
    blog_es: blogCollection('es'),
    blog_pt_br: blogCollection('pt-br'),
    pages_fr: pagesCollection('fr'),
    pages_en: pagesCollection('en'),
    pages_es: pagesCollection('es'),
    pages_pt_br: pagesCollection('pt-br'),
  },
})
