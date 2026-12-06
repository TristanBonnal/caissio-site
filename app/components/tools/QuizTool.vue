<script setup lang="ts">
// "Which chess opening should I play?" (add-free-tools D2, D6, D7): seven questions, then one
// White repertoire and Black's answers to 1.e4 and 1.d4, each with why; answers in the URL.
import { answersQuery, parseAnswers, quizQuestions, recommend, type Answers } from '~/utils/quiz'

const { t } = useI18n()
const openings = inject(toolOpeningsKey)!
const { initial, write } = useQueryState()

const answers = ref<Partial<Answers>>({ ...parseAnswers(initial) })
const complete = computed(() => parseAnswers(answers.value))
const result = computed(() => complete.value ? recommend(complete.value) : [])
const resultHeading = useTemplateRef<HTMLElement>('resultHeading')

watch(complete, (now, before) => {
  write(now ? answersQuery(now) : null)
  if (now && !before) nextTick(() => resultHeading.value?.focus())
})

function opening(key: string) {
  return openings.value.find(entry => entry.key === key)
}

function restart() {
  answers.value = {}
}
</script>

<template>
  <div class="quiz">
    <form class="space-y-8" @submit.prevent>
      <fieldset v-for="(question, index) in quizQuestions" :key="question.id">
        <legend class="field-label">
          <span class="text-muted">{{ index + 1 }}/{{ quizQuestions.length }} · </span>{{ t(`tools.quiz.questions.${question.id}.label`) }}
        </legend>
        <div class="mt-3 flex flex-wrap gap-2.5">
          <label v-for="answer in question.answers" :key="answer" class="field-choice">
            <input v-model="answers[question.id]" type="radio" :name="`quiz-${question.id}`" :value="answer">
            <span>{{ t(`tools.quiz.questions.${question.id}.answers.${answer}`) }}</span>
          </label>
        </div>
      </fieldset>
    </form>

    <p v-if="!complete" class="mt-8 text-muted" aria-live="polite">
      {{ t('tools.quiz.remaining', quizQuestions.length - Object.keys(answers).length) }}
    </p>

    <section v-else class="mt-10 border-t border-line pt-8" aria-labelledby="quiz-result-title">
      <h2 id="quiz-result-title" ref="resultHeading" tabindex="-1" class="text-2xl font-bold focus:outline-none">{{ t('tools.quiz.resultTitle') }}</h2>
      <ul class="mt-6 space-y-5">
        <li v-for="item in result" :key="item.slot" class="rounded-button bg-surface/60 p-5">
          <p class="eyebrow">{{ t(`tools.quiz.slots.${item.slot}`) }}</p>
          <p class="mt-1 font-display text-xl font-bold">{{ opening(item.key)?.name }}</p>
          <p class="mt-2">{{ t(`tools.quiz.reasons.${item.rule}`) }}</p>
          <NuxtLink v-if="opening(item.key)?.path" :to="opening(item.key)!.path!" class="mt-3 inline-block font-semibold text-highlight underline underline-offset-4">
            {{ t('tools.quiz.openPage', { name: opening(item.key)?.name }) }}
          </NuxtLink>
        </li>
      </ul>
      <div class="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <div class="flex-1">
          <p class="font-display text-lg font-bold">{{ t('tools.quiz.ctaTitle') }}</p>
          <p class="mt-1 text-muted">{{ t('tools.quiz.ctaText') }}</p>
        </div>
        <PlayBadge placement="tool-quiz" :content="result.map(item => item.key)" />
      </div>
      <p class="mt-6 text-sm text-muted">{{ t('tools.quiz.share') }}</p>
      <button type="button" class="button-quiet mt-4" @click="restart">{{ t('tools.quiz.restart') }}</button>
    </section>
  </div>
</template>
