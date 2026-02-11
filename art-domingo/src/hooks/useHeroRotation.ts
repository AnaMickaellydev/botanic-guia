import { useEffect, useState } from 'react'

export const useHeroRotation = (length: number) => {
  const [heroIndex, setHeroIndex] = useState(0)

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (prefersReduced?.matches || !length) return undefined

    const interval = setInterval(() => {
      setHeroIndex((current) => (current + 1) % length)
    }, 4000)

    return () => clearInterval(interval)
  }, [length])

  return heroIndex
}
