import { Droplets, MapPin, Sun, Thermometer } from 'lucide-react'
import { motion } from 'motion/react'

export type Plant = {
  id: string
  name: string
  scientificName: string
  image: string
  biome: string
  light: string
  water: string
  temperature: string
  origin: string
  description: string
  curiosity: string
}

type PlantCardProps = {
  plant: Plant
  index: number
}

const biomeColors: Record<string, string> = {
  Amazônia: 'var(--bioma-amazonia)',
  'Mata Atlântica': 'var(--bioma-atlantica)',
  Cerrado: 'var(--bioma-cerrado)',
  Caatinga: 'var(--bioma-caatinga)',
  Pantanal: 'var(--bioma-pantanal)',
  Pampa: 'var(--bioma-pampa)',
}

export const PlantCard = ({ plant, index }: PlantCardProps) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.5,
      delay: index * 0.05,
      ease: [0.4, 0, 0.2, 1],
    }}
    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 border border-[var(--atlas-sand)]"
  >
    <div className="relative aspect-[4/3] overflow-hidden bg-[var(--atlas-cream)]">
      <img
        src={plant.image}
        alt={plant.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      <div
        className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-white shadow-lg"
        style={{ backgroundColor: biomeColors[plant.biome] || 'var(--atlas-sage)' }}
      >
        <span style={{ fontSize: '0.75rem', fontWeight: 500 }}>{plant.biome}</span>
      </div>
    </div>

    <div className="p-6 space-y-4">
      <div className="space-y-1">
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.5rem',
            fontWeight: 600,
            color: 'var(--atlas-charcoal)',
            lineHeight: 1.3,
          }}
        >
          {plant.name}
        </h3>
        <p
          style={{
            fontSize: '0.875rem',
            fontStyle: 'italic',
            color: 'var(--atlas-charcoal-soft)',
          }}
        >
          {plant.scientificName}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[var(--atlas-cream)] flex items-center justify-center flex-shrink-0">
            <Sun className="w-4 h-4 text-[var(--atlas-sage)]" />
          </div>
          <div>
            <p style={{ fontSize: '0.6875rem', color: 'var(--atlas-charcoal-soft)' }}>Luz</p>
            <p style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--atlas-charcoal)' }}>
              {plant.light}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[var(--atlas-cream)] flex items-center justify-center flex-shrink-0">
            <Droplets className="w-4 h-4 text-[var(--atlas-sage)]" />
          </div>
          <div>
            <p style={{ fontSize: '0.6875rem', color: 'var(--atlas-charcoal-soft)' }}>Água</p>
            <p style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--atlas-charcoal)' }}>
              {plant.water}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[var(--atlas-cream)] flex items-center justify-center flex-shrink-0">
            <Thermometer className="w-4 h-4 text-[var(--atlas-sage)]" />
          </div>
          <div>
            <p style={{ fontSize: '0.6875rem', color: 'var(--atlas-charcoal-soft)' }}>
              Temperatura
            </p>
            <p style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--atlas-charcoal)' }}>
              {plant.temperature}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-[var(--atlas-cream)] flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-[var(--atlas-sage)]" />
          </div>
          <div>
            <p style={{ fontSize: '0.6875rem', color: 'var(--atlas-charcoal-soft)' }}>Origem</p>
            <p style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--atlas-charcoal)' }}>
              {plant.origin}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-[var(--atlas-sand)]">
        <p
          style={{
            fontSize: '0.9375rem',
            lineHeight: 1.6,
            color: 'var(--atlas-charcoal-soft)',
          }}
        >
          {plant.description}
        </p>
      </div>

      {plant.curiosity && (
        <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--atlas-cream)' }}>
          <p
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              color: 'var(--atlas-sage)',
              marginBottom: '0.5rem',
            }}
          >
            Curiosidade
          </p>
          <p
            style={{
              fontSize: '0.875rem',
              lineHeight: 1.6,
              color: 'var(--atlas-charcoal)',
              fontStyle: 'italic',
            }}
          >
            {plant.curiosity}
          </p>
        </div>
      )}
    </div>
  </motion.article>
)
