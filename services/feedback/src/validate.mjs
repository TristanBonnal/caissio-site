// Checks the fields of a feedback message (feedback spec, "Feedback page").
export const locales = ['fr', 'en', 'es', 'pt-br', 'de']
export const kinds = ['bug', 'idea', 'question', 'other']
export const messageLength = { min: 10, max: 2000 }

// One plain address: no spaces, commas, angle brackets or line breaks, a dot in the domain.
const emailPattern = /^[^\s@<>,;"()[\]\\]+@[^\s@<>,;"()[\]\\]+\.[^\s@<>,;"()[\]\\]+$/
// A path of the site, as the footer link passes it: no scheme, no host, no spaces.
const pagePattern = /^\/(?!\/)[\w\-./~%]*$/

const text = value => (typeof value === 'string' ? value.trim() : null)

export function validateFeedback(fields) {
  const errors = {}

  const locale = text(fields.locale)
  if (!locales.includes(locale)) errors.locale = 'invalid'

  const kind = text(fields.kind)
  if (!kinds.includes(kind)) errors.kind = 'required'

  const message = text(fields.message)?.replace(/\r\n?/g, '\n') ?? null
  const length = message === null ? 0 : [...message].length
  if (!message) errors.message = 'required'
  else if (length < messageLength.min) errors.message = 'tooShort'
  else if (length > messageLength.max) errors.message = 'tooLong'

  let email = null
  if (fields.email !== undefined && fields.email !== null) {
    email = text(fields.email)
    if (email === null || (email !== '' && (email.length > 254 || !emailPattern.test(email)))) errors.email = 'invalid'
    if (email === '') email = null
  }

  const pageText = text(fields.page)
  const page = pageText && pageText.length <= 200 && pagePattern.test(pageText) ? pageText : null

  if (Object.keys(errors).length) return { ok: false, errors }
  return { ok: true, value: { locale, kind, message, email, page } }
}
