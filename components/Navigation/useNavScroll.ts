import { useEffect, useRef, useState, type RefObject } from 'react'

type ScrollLockSnapshot = {
  overflow: string
  position: string
  top: string
  width: string
  offset: number
}

export function useNavScroll(isOverlayOpen: boolean, barRef: RefObject<HTMLElement | null>) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOverFooter, setIsOverFooter] = useState(false)
  const scrollLock = useRef<ScrollLockSnapshot | null>(null)

  useEffect(() => {
    const onScroll = () => {
      if (scrollLock.current) return
      setIsScrolled(window.scrollY > 12)
      const footer = document.getElementById('footer')
      const navHeight = barRef.current?.offsetHeight ?? 0
      setIsOverFooter(!!footer && footer.getBoundingClientRect().top <= navHeight)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [barRef])

  const release = (restoreScroll: boolean) => {
    const lock = scrollLock.current
    if (!lock) return
    scrollLock.current = null

    const { body } = document
    body.style.overflow = lock.overflow
    body.style.position = lock.position
    body.style.top = lock.top
    body.style.width = lock.width
    if (restoreScroll) window.scrollTo({ top: lock.offset, behavior: 'instant' })
  }

  useEffect(() => {
    if (!isOverlayOpen) return

    const { body } = document
    const offset = window.scrollY
    scrollLock.current = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      offset,
    }

    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${offset}px`
    body.style.width = '100%'

    return () => release(true)
  }, [isOverlayOpen])

  return { isScrolled, isOverFooter, release }
}
