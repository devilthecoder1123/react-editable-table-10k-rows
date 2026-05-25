import { useEffect, useState, type RefObject } from 'react'

export function useElementHeight(ref: RefObject<HTMLElement | null>, fallback = 400): number {
  const [height, setHeight] = useState(fallback)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const update = () => {
      const next = Math.floor(element.getBoundingClientRect().height)
      if (next > 0) setHeight(next)
    }

    update()
    const observer = new ResizeObserver(update)
    observer.observe(element)
    window.addEventListener('resize', update)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', update)
    }
  }, [ref, ref.current])

  return height
}

