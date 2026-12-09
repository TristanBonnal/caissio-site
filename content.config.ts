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
  // A study (publish-opening-depth-study D6): its aggregates file in content/data/, without .json.
  study: z.string().optional(),
  // Common questions after the body (seo-quick-wins D3), so far on the guide on learning an opening.
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5).optional(),
})

// An opening page (add-opening-pages D2): its prose in Markdown, with one
// ::opening-chapter block per chapter of the app's repertoire `key`.
const openingSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.string(),
  updated: z.string().optional(),
  // The repertoire's key in the app (app/data/starters.json), shared by the five translations.
  key: z.string(),
  takeaways: z.array(z.string().max(160)).min(3).max(5),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5),
  // 2 or 3 other repertoire keys (D7).
  related: z.array(z.string()).min(2).max(3),
})

// A tool page (add-free-tools D1): the method in Markdown, the tool itself is a component.
const toolSchema = z.object({
  title: z.string(),
  description: z.string(),
  // The tool's short name and one sentence on what it answers, for the tools page.
  name: z.string(),
  summary: z.string(),
  date: z.string(),
  updated: z.string().optional(),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5),
})

const pageSchema = z.object({
  title: z.string(),
  updated: z.string(),
  // Common questions after the page (seo-quick-wins D4), so far on the openings hub's guide.
  faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(5).optional(),
})

function blogCollection(locale: string) {
  return defineCollection({ type: 'page', source: { include: `blog/${locale}/*.md`, prefix: '' }, schema: blogSchema })
}

function openingsCollection(locale: string) {
  return defineCollection({ type: 'page', source: { include: `openings/${locale}/*.md`, prefix: '' }, schema: openingSchema })
}

function toolsCollection(locale: string) {
  return defineCollection({ type: 'page', source: { include: `tools/${locale}/*.md`, prefix: '' }, schema: toolSchema })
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
    blog_de: blogCollection('de'),
    openings_fr: openingsCollection('fr'),
    openings_en: openingsCollection('en'),
    openings_es: openingsCollection('es'),
    openings_pt_br: openingsCollection('pt-br'),
    openings_de: openingsCollection('de'),
    tools_fr: toolsCollection('fr'),
    tools_en: toolsCollection('en'),
    tools_es: toolsCollection('es'),
    tools_pt_br: toolsCollection('pt-br'),
    tools_de: toolsCollection('de'),
    pages_fr: pagesCollection('fr'),
    pages_en: pagesCollection('en'),
    pages_es: pagesCollection('es'),
    pages_pt_br: pagesCollection('pt-br'),
    pages_de: pagesCollection('de'),
  },
})
