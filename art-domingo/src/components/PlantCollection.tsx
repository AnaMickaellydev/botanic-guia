import { PlantCard, type Plant } from './PlantCard'

type PlantCollectionProps = {
  plants: Plant[]
}

const PlantCollection = ({ plants }: PlantCollectionProps) => {
  if (plants.length === 0) {
    return (
      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="text-center py-20">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--atlas-cream)] flex items-center justify-center">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--atlas-sage)"
              strokeWidth="1.5"
            >
              <path
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.75rem',
              fontWeight: 600,
              color: 'var(--atlas-charcoal)',
              marginBottom: '0.5rem',
            }}
          >
            Nenhuma planta encontrada
          </h3>
          <p style={{ fontSize: '0.9375rem', color: 'var(--atlas-charcoal-soft)' }}>
            Tente ajustar os filtros para explorar outras espécies
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-[1400px] mx-auto px-8 py-12">
      <div className="mb-6">
        <p style={{ fontSize: '0.875rem', color: 'var(--atlas-charcoal-soft)' }}>
          Exibindo{' '}
          <span style={{ fontWeight: 600, color: 'var(--atlas-charcoal)' }}>{plants.length}</span>{' '}
          {plants.length === 1 ? 'espécie' : 'espécies'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {plants.map((plant, index) => (
          <PlantCard key={plant.id} plant={plant} index={index} />
        ))}
      </div>
    </div>
  )
}

export default PlantCollection
