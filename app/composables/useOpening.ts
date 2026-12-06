import type { InjectionKey, Ref } from 'vue'
import type { Opening } from '~/utils/openings'

// The repertoire an opening page shows, for its ::opening-chapter blocks.
export const openingKey: InjectionKey<Ref<Opening>> = Symbol('opening')
