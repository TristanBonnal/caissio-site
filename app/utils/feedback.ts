// The feedback page's logic (design D5 of add-feedback-form), pure so that node --test checks
// it (scripts/feedback.test.mjs). Fields are checked with the service's own rules.
import { validateFeedback } from '../../services/feedback/src/validate.mjs'

export { minimumFillMs as feedbackMinimumFillMs } from '../../services/feedback/src/timing.mjs'

export type FeedbackField = 'kind' | 'message' | 'email'
export type FeedbackErrors = Partial<Record<FeedbackField, string>>
export type FeedbackOutcome =
  | { kind: 'sent' }
  | { kind: 'invalid', errors: FeedbackErrors }
  | { kind: 'rateLimited' }
  | { kind: 'unavailable' }

const errorKeys: Record<FeedbackField, Record<string, string>> = {
  kind: { required: 'feedback.errors.kindRequired' },
  message: {
    required: 'feedback.errors.messageRequired',
    tooShort: 'feedback.errors.messageTooShort',
    tooLong: 'feedback.errors.messageTooLong',
  },
  email: { invalid: 'feedback.errors.emailInvalid' },
}

/** The i18n key of each field's error, from the service's error codes. */
function errorMessages(codes: Record<string, string>): FeedbackErrors {
  const errors: FeedbackErrors = {}
  for (const field of Object.keys(errorKeys) as FeedbackField[]) {
    const code = codes[field]
    const key = code === undefined ? undefined : errorKeys[field][code]
    if (key) errors[field] = key
  }
  return errors
}

/** The page a visitor came from, as the footer link passes it in `?from=`. */
export function feedbackSourcePage(from: unknown): string {
  const value = Array.isArray(from) ? from[0] : from
  return typeof value === 'string' && /^\/(?!\/)[\w\-./~%]*$/.test(value) && value.length <= 200 ? value : ''
}

export function checkFeedback(fields: { locale: string, kind: string, message: string, email: string }): FeedbackErrors {
  const result = validateFeedback(fields)
  return result.ok ? {} : errorMessages(result.errors)
}

export function feedbackOutcome(status: number, body: unknown): FeedbackOutcome {
  const answer = (body && typeof body === 'object' ? body : {}) as { ok?: boolean, errors?: Record<string, string>, error?: string }
  if (status === 200 && answer.ok) return { kind: 'sent' }
  if (status === 400 && answer.errors) return { kind: 'invalid', errors: errorMessages(answer.errors) }
  if (status === 429) return { kind: 'rateLimited' }
  return { kind: 'unavailable' }
}
