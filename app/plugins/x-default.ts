import type { HeadTag } from '@unhead/vue'
import { withXDefault } from '~/utils/x-default'

// The i18n module points x-default to the default locale (French); the seo spec wants the
// English version when one exists (seo-foundations, design D2). Rewrites, or adds, the
// x-default link of every page from its resolved alternates.
export default defineNuxtPlugin(() => {
  injectHead().use({
    key: 'x-default',
    hooks: {
      'tags:resolve'({ tags }: { tags: HeadTag[] }) {
        const alternateTags = tags.filter(tag => tag.tag === 'link' && tag.props.rel === 'alternate' && tag.props.hreflang)
        const alternates = alternateTags.map(tag => ({ hreflang: String(tag.props.hreflang), href: String(tag.props.href) }))
        const target = withXDefault(alternates).find(link => link.hreflang === 'x-default')?.href
        if (!target) return
        const existing = alternateTags.find(tag => tag.props.hreflang === 'x-default')
        if (existing) {
          existing.props.href = target
          return
        }
        const template = alternateTags[0]!
        tags.splice(tags.indexOf(template), 0, { ...template, props: { ...template.props, hreflang: 'x-default', href: target } })
      },
    },
  })
})
