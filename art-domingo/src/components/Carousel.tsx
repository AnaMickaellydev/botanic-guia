import { motion, useReducedMotion } from 'motion/react'
import type { Plant } from '../types/plant'

type CarouselProps = {
  plants: Plant[]
}

const Carousel = ({ plants }: CarouselProps) => {
  const reduceMotion = useReducedMotion()
  const items = plants.slice(0, 10)
  const loopItems = [...items, ...items]

  return (
    <section className="carousel">
      <div className="carousel-head">
        <span className="eyebrow">Galeria viva</span>
        <h2>Carrossel botânico</h2>
        <p>Uma passagem suave por espécies brasileiras.</p>
      </div>
      <div className="carousel-viewport">
        <motion.div
          className="carousel-track"
          animate={reduceMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 75,
                  repeat: Infinity,
                  ease: 'linear',
                }
          }
        >
          {loopItems.map((plant, index) => {
            const isDuplicate = index >= items.length
            return (
              <div
                key={`${plant.name}-${index}`}
                className="carousel-card"
                aria-hidden={isDuplicate}
              >
                <img src={plant.image} alt={plant.name} loading="lazy" />
                <div className="carousel-card-label">
                  <span>{plant.name}</span>
                  <small>{plant.biome}</small>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

export default Carousel
