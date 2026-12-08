const dateLocales: Record<string, string> = {
  'fr': 'fr-FR',
  'en': 'en-GB',
  'es': 'es-ES',
  'pt-br': 'pt-BR',
  'de': 'de-DE',
}

const euroPriceLocales: Record<string, string> = {
  'fr': 'fr-FR',
  'en': 'en-IE',
  'es': 'es-ES',
  'pt-br': 'pt-PT',
  'de': 'de-DE',
}

export function useFormat() {
  const { locale } = useI18n()
  const { pricing } = useAppConfig()

  function formatPrice(amount: number) {
    const priceLocale = euroPriceLocales[locale.value] ?? 'en-IE'
    return new Intl.NumberFormat(priceLocale, { style: 'currency', currency: pricing.currency }).format(amount)
  }

  function formatDate(isoDate: string) {
    const dateLocale = dateLocales[locale.value] ?? 'en-GB'
    return new Intl.DateTimeFormat(dateLocale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(isoDate))
  }

  return { formatPrice, formatDate }
}
