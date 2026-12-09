<script setup lang="ts">
// Feedback form (design D5 of add-feedback-form, D1 of harden-feedback-spam): the script checks
// the fields in place, sends JSON with a signed load time and shows the answer without leaving
// the page. The service drops any message without that token, so without JavaScript the send
// button stays disabled and the page gives the contact address instead.
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { publisher } = useAppConfig()

usePageSeo({ title: t('meta.feedbackTitle'), description: t('meta.feedbackDescription'), noIndex: true })

const kinds = ['bug', 'idea', 'question', 'other'] as const

const kind = ref('')
const message = ref('')
const email = ref('')
const page = ref('')
const loadedAt = ref('')
const errors = ref<FeedbackErrors>({})
const status = ref<'idle' | 'sending' | 'sent' | 'invalid' | 'rateLimited' | 'unavailable'>('idle')
const enhanced = ref(false)

const form = useTemplateRef<HTMLFormElement>('form')
const thanks = useTemplateRef<HTMLElement>('thanks')

const fields = () => ({ locale: locale.value, kind: kind.value, message: message.value, email: email.value })

async function fetchToken() {
  try {
    const response = await fetch('/api/feedback/token', { cache: 'no-store' })
    if (response.ok) loadedAt.value = (await response.json()).token ?? ''
  }
  catch {
    // Tried again when the visitor sends.
  }
}

onMounted(() => {
  enhanced.value = true
  // The route the visitor came from, as Vue Router records it (seo-crawl-fixes D1).
  page.value = feedbackSourcePage(window.history.state?.back)
  fetchToken()
})

// Once a field is flagged, its error goes away as soon as it is fixed.
watch([kind, message, email], () => {
  if (!Object.keys(errors.value).length) return
  const now = checkFeedback(fields())
  errors.value = Object.fromEntries(Object.entries(now).filter(([field]) => field in errors.value))
})

const describedBy = (field: FeedbackField, hint?: string) =>
  [hint, errors.value[field] ? `feedback-${field}-error` : undefined].filter(Boolean).join(' ') || undefined

async function focusFirstError() {
  await nextTick()
  const first = (['kind', 'message', 'email'] as const).find(field => errors.value[field])
  const field = first ? form.value?.querySelector<HTMLElement>(`[name="${first}"]`) : null
  if (!field) return
  // Scroll to the whole field, label included, rather than to the input under the sticky header.
  field.focus({ preventScroll: true })
  field.closest('[data-field]')?.scrollIntoView({ block: 'start' })
}

async function submit() {
  if (status.value === 'sending') return
  errors.value = checkFeedback(fields())
  if (Object.keys(errors.value).length) {
    status.value = 'invalid'
    return focusFirstError()
  }

  status.value = 'sending'
  // Without a token the service would drop the message while answering that it arrived.
  if (!loadedAt.value) {
    await fetchToken()
    if (!loadedAt.value) {
      status.value = 'unavailable'
      return
    }
    // A token younger than 3 seconds marks a bot: let this one age before sending.
    await new Promise(resolve => setTimeout(resolve, feedbackMinimumFillMs + 200))
  }
  let outcome: FeedbackOutcome
  try {
    const website = (form.value?.elements.namedItem('website') as HTMLInputElement | null)?.value ?? ''
    const response = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...fields(), page: page.value, loadedAt: loadedAt.value, website }),
    })
    outcome = feedbackOutcome(response.status, await response.json().catch(() => null))
  }
  catch {
    outcome = { kind: 'unavailable' }
  }

  if (outcome.kind === 'invalid') {
    errors.value = outcome.errors
    status.value = 'invalid'
    return focusFirstError()
  }
  status.value = outcome.kind
  if (outcome.kind === 'sent') {
    await nextTick()
    thanks.value?.focus()
  }
}
</script>

<template>
  <div class="container-site pt-12 pb-8 sm:pt-20">
    <h1 class="text-3xl font-bold sm:text-5xl">{{ t('feedback.title') }}</h1>
    <p class="mt-4 max-w-2xl text-lg text-muted">{{ t('feedback.intro') }}</p>

    <div class="card mt-10 max-w-2xl p-6 sm:p-8">
      <div v-if="status === 'sent'" ref="thanks" tabindex="-1" class="feedback-thanks">
        <h2 class="text-2xl font-bold">{{ t('feedback.thanksTitle') }}</h2>
        <p class="mt-3">{{ t('feedback.thanksText') }}</p>
        <NuxtLink :to="localePath('/')" class="button-primary mt-6">{{ t('feedback.thanksBack') }}</NuxtLink>
      </div>

      <form
        v-else
        ref="form"
        action="/api/feedback"
        method="post"
        :novalidate="enhanced"
        class="space-y-7"
        @submit.prevent="submit"
      >
        <input type="hidden" name="locale" :value="locale">
        <input type="hidden" name="page" :value="page">
        <input type="hidden" name="loadedAt" :value="loadedAt">
        <div class="feedback-trap" aria-hidden="true">
          <label for="feedback-website">{{ t('feedback.honeypot') }}</label>
          <input id="feedback-website" type="text" name="website" value="" tabindex="-1" autocomplete="off">
        </div>

        <fieldset data-field :aria-describedby="describedBy('kind')">
          <legend class="feedback-label">{{ t('feedback.kindLegend') }}</legend>
          <p v-if="errors.kind" id="feedback-kind-error" class="feedback-error">{{ t(errors.kind) }}</p>
          <div class="mt-3 flex flex-wrap gap-2.5">
            <label v-for="option in kinds" :key="option" class="feedback-choice">
              <input v-model="kind" type="radio" name="kind" :value="option" required>
              <span>{{ t(`feedback.kinds.${option}`) }}</span>
            </label>
          </div>
        </fieldset>

        <div data-field>
          <label for="feedback-message" class="feedback-label">{{ t('feedback.messageLabel') }}</label>
          <p id="feedback-message-hint" class="feedback-hint">{{ t('feedback.messageHint') }}</p>
          <textarea
            id="feedback-message"
            v-model="message"
            name="message"
            rows="7"
            required
            minlength="10"
            maxlength="2000"
            class="feedback-input mt-2"
            :aria-invalid="errors.message ? 'true' : undefined"
            :aria-describedby="describedBy('message', 'feedback-message-hint')"
          />
          <p v-if="errors.message" id="feedback-message-error" class="feedback-error">{{ t(errors.message) }}</p>
        </div>

        <div data-field>
          <label for="feedback-email" class="feedback-label">{{ t('feedback.emailLabel') }}</label>
          <p id="feedback-email-hint" class="feedback-hint">{{ t('feedback.emailHint') }}</p>
          <input
            id="feedback-email"
            v-model="email"
            type="email"
            name="email"
            autocomplete="email"
            maxlength="254"
            class="feedback-input mt-2"
            :aria-invalid="errors.email ? 'true' : undefined"
            :aria-describedby="describedBy('email', 'feedback-email-hint')"
          >
          <p v-if="errors.email" id="feedback-email-error" class="feedback-error">{{ t(errors.email) }}</p>
        </div>

        <div role="status" class="feedback-status">
          <p v-if="status === 'invalid'" class="feedback-error">{{ t('feedback.errorSummary') }}</p>
          <p v-else-if="status === 'rateLimited'" class="feedback-error">{{ t('feedback.rateLimited') }}</p>
          <p v-else-if="status === 'unavailable'" class="feedback-error">
            {{ t('feedback.unavailable') }} <a :href="`mailto:${publisher.email}`" class="underline">{{ publisher.email }}</a>.
          </p>
        </div>

        <noscript>
          <p class="feedback-error">
            {{ t('feedback.noScript') }} <a :href="`mailto:${publisher.email}`" class="underline">{{ publisher.email }}</a>.
          </p>
        </noscript>

        <button type="submit" class="button-primary" :disabled="!enhanced" :aria-disabled="status === 'sending' ? 'true' : undefined">
          {{ status === 'sending' ? t('feedback.sending') : t('feedback.send') }}
        </button>

        <p class="text-sm text-muted">
          {{ t('feedback.privacyText') }}
          <NuxtLink :to="localePath('/privacy')" class="underline">{{ t('feedback.privacyLink') }}</NuxtLink>
        </p>
      </form>
    </div>
  </div>
</template>

<style scoped>
.feedback-label {
  display: block;
  font-family: var(--font-display);
  font-weight: 600;
}

.feedback-hint {
  margin-top: 0.25rem;
  font-size: 0.9375rem;
  color: var(--color-muted);
}

.feedback-input {
  display: block;
  width: 100%;
  min-height: 44px;
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-button);
  background: var(--color-canvas);
  color: var(--color-ink);
}

.feedback-input[aria-invalid='true'] {
  border-color: var(--color-highlight);
  border-width: 2px;
}

textarea.feedback-input {
  resize: vertical;
}

.feedback-choice {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0.5rem 1rem 0.5rem 0.75rem;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-button);
  background: var(--color-canvas);
  cursor: pointer;
}

.feedback-choice:has(input:checked) {
  border-color: var(--color-ink);
  background: var(--color-surface);
  font-weight: 600;
}

.feedback-choice input {
  accent-color: var(--color-primary);
  width: 1.125rem;
  height: 1.125rem;
}

.feedback-error {
  margin-top: 0.375rem;
  font-weight: 600;
  color: var(--color-highlight);
}

.feedback-thanks:focus {
  outline: none;
}

/* Off-screen, not display:none: bots fill fields they can see in the markup. */
.feedback-trap {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}
</style>
