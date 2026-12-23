import { getStoryThemeClass } from '@/data/storyThemes'

type NavAppearanceInput = {
  pathname: string
  isScrolled: boolean
  isOverFooter: boolean
}

export function getNavAppearance({
  pathname,
  isScrolled,
  isOverFooter,
}: NavAppearanceInput): string {
  if (isOverFooter) {
    return 'bg-primary text-white border-primary [--focus-ring:var(--color-highlight-main)]'
  }
  const themeClass = getStoryThemeClass(pathname)
  if (themeClass && !isScrolled) {
    return `${themeClass} bg-(--story) text-white border-white [--focus-ring:var(--color-highlight-main)]`
  }
  return 'bg-white text-black border-black'
}
