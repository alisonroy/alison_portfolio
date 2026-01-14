import { useEffect } from 'react'

export default function useSmoothScroll() {
  useEffect(() => {
    const handler = (e: Event) => {
      const target = e.target as HTMLAnchorElement
      if (!target?.hash) return
      const anchor = document.querySelector(target.hash)
      if (anchor) {
        e.preventDefault()
        anchor.scrollIntoView({ behavior: 'smooth' })
        history.pushState(null, '', target.hash)
      }
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])
}
