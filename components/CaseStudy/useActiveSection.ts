import { useEffect, useState } from 'react'

export function useActiveSection(ids: string[]): string {
  const [activeId, setActiveId] = useState(ids[0] ?? '')
  const key = ids.join('|')

  useEffect(() => {
    const elements = key
      .split('|')
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => !!element)

    const update = () => {
      const line = window.innerHeight * 0.3
      const current = elements.findLast((element) => element.getBoundingClientRect().top <= line)
      setActiveId((current ?? elements[0])?.id ?? '')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [key])

  return activeId
}
