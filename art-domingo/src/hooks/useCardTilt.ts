import type { FocusEvent, MouseEvent } from 'react'

type CardEvent = MouseEvent<HTMLElement> | FocusEvent<HTMLElement>

export const useCardTilt = () => {
  const handleCardMove = (event: CardEvent) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const hasCoords = 'clientX' in event && typeof event.clientX === 'number'
    const x = hasCoords ? event.clientX - rect.left : rect.width / 2
    const y = hasCoords ? event.clientY - rect.top : rect.height / 2
    const px = (x / rect.width) * 100
    const py = (y / rect.height) * 100
    const rx = ((y / rect.height) - 0.5) * -8
    const ry = ((x / rect.width) - 0.5) * 8

    card.style.setProperty('--px', `${px}%`)
    card.style.setProperty('--py', `${py}%`)
    card.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
    card.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
  }

  const handleCardLeave = (event: CardEvent) => {
    const card = event.currentTarget
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
    card.style.setProperty('--px', '50%')
    card.style.setProperty('--py', '50%')
  }

  return { handleCardMove, handleCardLeave }
}
