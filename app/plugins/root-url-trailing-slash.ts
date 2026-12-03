import { withoutTrailingSlash, withTrailingSlash } from 'ufo'

export default defineNuxtPlugin(() => {
  const siteRootWithoutSlash = withoutTrailingSlash(useRuntimeConfig().public.i18n.baseUrl)
  const siteRoot = withTrailingSlash(siteRootWithoutSlash)

  injectHead().use({
    key: 'root-url-trailing-slash',
    hooks: {
      'tags:resolve'({ tags }) {
        for (const tag of tags) {
          if (tag.props.href === siteRootWithoutSlash) tag.props.href = siteRoot
          if (tag.props.property === 'og:url' && tag.props.content === siteRootWithoutSlash) tag.props.content = siteRoot
        }
      },
    },
  })
})
