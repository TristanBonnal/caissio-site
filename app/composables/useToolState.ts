import type { InjectionKey, Ref } from 'vue'
import type { HubEntry } from '~/utils/openings'

// The ready-made repertoires in the page language, with their opening page paths, read during
// prerendering by the tool page and handed to the quiz and the finder, which load later.
export type PublishedOpening = HubEntry & { path: string | null }
export const toolOpeningsKey: InjectionKey<Ref<PublishedOpening[]>> = Symbol('tool-openings')

/** A tool's state in the URL query (add-free-tools D6), replaced in place so sharing needs no button. */
export function useQueryState() {
  const route = useRoute()

  function write(query: Record<string, string> | null) {
    const url = new URL(window.location.href)
    url.search = query ? new URLSearchParams(query).toString() : ''
    window.history.replaceState(window.history.state, '', url)
  }

  return { initial: { ...route.query } as Record<string, unknown>, write }
}
