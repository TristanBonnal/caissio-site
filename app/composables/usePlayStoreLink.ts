const playStoreLanguages: Record<string, string> = {
  'fr': 'fr',
  'en': 'en',
  'es': 'es',
  'pt-br': 'pt-BR',
}

export function usePlayStoreLink() {
  const { locale } = useI18n()
  const { playStore } = useAppConfig()

  return (placement: string) => {
    const referrer = new URLSearchParams({
      utm_source: 'caissio.app',
      utm_medium: 'site',
      utm_campaign: placement,
    }).toString()
    const query = new URLSearchParams({
      id: playStore.packageName,
      hl: playStoreLanguages[locale.value] ?? 'en',
      referrer,
    })
    return `${playStore.baseUrl}?${query.toString()}`
  }
}
