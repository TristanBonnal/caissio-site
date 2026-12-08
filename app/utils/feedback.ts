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

/**
 * The page a visitor came from: the router's previous route (`history.state.back`), without its
 * query or fragment, when it is a path of the site (seo-crawl-fixes D1: the footer links to one
 * feedback URL, with no `?from=`).
 */
export function feedbackSourcePage(back: unknown): string {
  const path = typeof back === 'string' ? back.split(/[?#]/)[0]! : ''
  return /^\/(?!\/)[\w\-./~%]*$/.test(path) && path.length <= 200 ? path : ''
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
