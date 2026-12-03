export function useFaqItems() {
  const { tm, rt } = useI18n()

  return computed(() => {
    const items = tm('faq.items') as unknown as Array<{ q: Parameters<typeof rt>[0], a: Parameters<typeof rt>[0] }>
    return items.map(item => ({ question: rt(item.q), answer: rt(item.a) }))
  })
}
