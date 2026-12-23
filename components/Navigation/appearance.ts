import { getStoryThemeClass } from '@/data/storyThemes'

type NavAppearanceInput = {
  pathname: string
  isScrolled: boolean
  isOverFooter: boolean
  isMenuOpen: boolean
}

export function getNavAppearance({
  pathname,
  isScrolled,
  isOverFooter,
  isMenuOpen,
}: NavAppearanceInput): string {
  if (isOverFooter && !isMenuOpen) {
    return 'bg-primary text-white border-primary [--focus-ring:var(--color-highlight-main)]'
  }
  const themeClass = getStoryThemeClass(pathname)
  if (themeClass && !isScrolled && !isMenuOpen) {
    return `${themeClass} bg-(--story) text-white border-white [--focus-ring:var(--color-highlight-main)]`
  }
  return 'bg-white text-black border-black'
}
