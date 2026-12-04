// Types of validate.mjs, which the site's feedback page imports too (app/utils/feedback.ts).
export declare const locales: string[]
export declare const kinds: string[]
export declare const messageLength: { min: number, max: number }

export interface FeedbackValue {
  locale: string
  kind: string
  message: string
  email: string | null
  page: string | null
}

export declare function validateFeedback(fields: Record<string, unknown>):
  | { ok: true, value: FeedbackValue }
  | { ok: false, errors: Record<string, string> }
