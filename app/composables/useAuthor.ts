// The maintainer as the author of the site (seo-foundations, design D6): one Person node with a
// fixed @id in every language, whose url is the author section of the About page in the page
// language, the target of article bylines too.
export const authorId = 'https://caissio.app/#/schema/person/tristan-bonnal'

export function useAuthor() {
  const { t } = useI18n()
  const localePath = useLocalePath()
  const { publisher } = useAppConfig()
  const path = `${localePath('about')}#${t('about.authorAnchor')}`

  return {
    name: publisher.name,
    path,
    person: definePerson({ '@id': authorId, 'name': publisher.name, 'url': `https://caissio.app${path}`, 'sameAs': publisher.profiles }),
  }
}
