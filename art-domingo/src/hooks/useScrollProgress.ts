import { useEffect } from 'react'

export const useScrollProgress = () => {
  useEffect(() => {
    const handleScroll = () => {
      const progress = Math.min(1, window.scrollY / 300)
      document.documentElement.style.setProperty('--scroll', progress.toFixed(3))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
}
