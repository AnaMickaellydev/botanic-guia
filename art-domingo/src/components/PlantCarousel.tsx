import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'

export type CarouselItem = {
  id: string
  image: string
  name: string
  scientificName: string
  biome: string
}

type PlantCarouselProps = {
  items: CarouselItem[]
}

const PlantCarousel = ({ items }: PlantCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isHovered) return undefined

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [items.length, isHovered])

  useEffect(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const itemWidth = 380
    const scrollPosition = activeIndex * itemWidth - container.offsetWidth / 2 + itemWidth / 2

    container.scrollTo({
      left: scrollPosition,
      behavior: 'smooth',
    })
  }, [activeIndex])

  return (
    <section className="py-16 bg-[var(--atlas-cream)] border-y border-[var(--atlas-sand)]">
      <div className="max-w-[1400px] mx-auto px-8 mb-8">
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2rem',
            fontWeight: 600,
            color: 'var(--atlas-charcoal)',
            textAlign: 'center',
            marginBottom: '0.5rem',
          }}
        >
          Galeria em Destaque
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--atlas-charcoal-soft)', fontSize: '0.9375rem' }}>
          Uma jornada visual pela diversidade botânica brasileira
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide px-8 pb-4 mx-auto max-w-[1400px]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex

          return (
            <motion.div
              key={item.id}
              className="flex-shrink-0 cursor-pointer group"
              style={{ width: '360px' }}
              animate={{
                scale: isActive ? 1 : 0.92,
                opacity: isActive ? 1 : 0.6,
              }}
              transition={{
                duration: 0.6,
                ease: [0.4, 0, 0.2, 1],
              }}
              onClick={() => setActiveIndex(index)}
            >
              <div
                className="relative overflow-hidden rounded-2xl bg-white shadow-lg"
                style={{
                  boxShadow: isActive
                    ? '0 20px 40px rgba(0,0,0,0.12), 0 8px 16px rgba(0,0,0,0.08)'
                    : '0 4px 12px rgba(0,0,0,0.06)',
                }}
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div
                    className="absolute top-4 right-4 px-3 py-1.5 rounded-full backdrop-blur-md"
                    style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.25)',
                      border: '1px solid rgba(255, 255, 255, 0.3)',
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', color: 'white', fontWeight: 500 }}>
                      {item.biome}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1.5rem',
                        fontWeight: 600,
                        marginBottom: '0.25rem',
                        textShadow: '0 2px 8px rgba(0,0,0,0.3)',
                      }}
                    >
                      {item.name}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.875rem',
                        fontStyle: 'italic',
                        opacity: 0.9,
                        textShadow: '0 1px 4px rgba(0,0,0,0.3)',
                      }}
                    >
                      {item.scientificName}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {items.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className="transition-all duration-300"
            style={{
              width: activeIndex === index ? '32px' : '8px',
              height: '8px',
              borderRadius: '4px',
              backgroundColor: activeIndex === index ? 'var(--atlas-sage)' : 'var(--atlas-sand)',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-label={`Ir para slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  )
}

export default PlantCarousel
