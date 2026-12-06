import { playStoreLink } from '~/utils/play-store-link'

export function usePlayStoreLink() {
  const { locale } = useI18n()
  const { playStore } = useAppConfig()

  return (placement: string, content?: string | readonly string[]) => playStoreLink(playStore, locale.value, placement, content)
}
