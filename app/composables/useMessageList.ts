export function useMessageList() {
  const { tm, rt } = useI18n()

  return (key: string): string[] => {
    const messages = tm(key)
    if (!Array.isArray(messages)) return []
    return messages.map(message => rt(message as Parameters<typeof rt>[0]))
  }
}
