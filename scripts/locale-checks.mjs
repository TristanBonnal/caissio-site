// Completeness and typography rules of the locale strings and content (spec localization, "Complete translations").

export function missingKeyFaults(messagesByLocale) {
  const allKeys = new Set(Object.values(messagesByLocale).flatMap(messages => [...messages.keys()]))
  const faults = []
  for (const [locale, messages] of Object.entries(messagesByLocale)) {
    for (const key of allKeys) {
      if (!messages.has(key)) faults.push(`${locale}: missing key "${key}"`)
      else if (typeof messages.get(key) === 'string' && messages.get(key).trim() === '') faults.push(`${locale}: empty key "${key}"`)
    }
  }
  return faults
}

function excerpt(text, index) {
  return text.slice(Math.max(0, index - 20), index + 3)
}

function withoutUrls(text) {
  return text.replace(/https?:\/\/\S+/g, '')
}

function frenchTypographyFaults(text) {
  const plain = withoutUrls(text)
  return [...plain.matchAll(/ ([:;!?»])|« /g)].map(match => excerpt(plain, match.index))
}

function germanTypographyFaults(text) {
  const plain = withoutUrls(text)
  const faults = [...plain.matchAll(/[ \u00A0\u202F][:;!?]|[«»”"]/g)].map(match => excerpt(plain, match.index))
  let quoteOpen = false
  for (const match of plain.matchAll(/[„“]/g)) {
    if (match[0] === '„') quoteOpen = true
    else if (quoteOpen) quoteOpen = false
    else faults.push(excerpt(plain, match.index))
  }
  return faults
}

const typographyRules = { fr: frenchTypographyFaults, de: germanTypographyFaults }

export const typographyLocales = Object.keys(typographyRules)

export function typographyFaults(locale, text) {
  return typographyRules[locale]?.(text) ?? []
}
