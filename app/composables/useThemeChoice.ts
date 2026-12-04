import type { Theme } from '~/utils/theme'

// The visitor's stored theme, or null while the site follows the system (add-theme-toggle).
export const useThemeChoice = () => useState<Theme | null>('theme-choice', () => null)
