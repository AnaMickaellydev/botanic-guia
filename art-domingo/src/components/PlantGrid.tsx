import type { FocusEvent, MouseEvent } from 'react'
import { AnimatePresence, LayoutGroup } from 'motion/react'
import type { PetSafety, Plant } from '../types/plant'
import PlantCard from './PlantCard'

type CardEvent = MouseEvent<HTMLElement> | FocusEvent<HTMLElement>

type PlantGridProps = {
  plants: Plant[]
  onCardMove?: (event: CardEvent) => void
  onCardLeave?: (event: CardEvent) => void
  petLabels: Record<PetSafety, string>
}

const PlantGrid = ({ plants, onCardMove, onCardLeave, petLabels }: PlantGridProps) => (
  <section className="grid" id="colecao">
    <div className="collection-head">
      <div>
        <span className="eyebrow">Coleção botânica</span>
        <h2>Espécies em destaque</h2>
        <p>
          Seleções de espécies nativas e populares, com histórias e cuidados
          essenciais para cada clima.
        </p>
      </div>
      <div className="collection-meta">
        <span>Atualizado em</span>
        <strong>{new Date().getFullYear()}</strong>
      </div>
    </div>
    <LayoutGroup>
      <AnimatePresence mode="popLayout">
        {plants.map((plant) => (
          <PlantCard
            key={plant.name}
            plant={plant}
        onMove={onCardMove}
        onLeave={onCardLeave}
            petLabel={petLabels[plant.petSafety]}
          />
        ))}
      </AnimatePresence>
    </LayoutGroup>
    {plants.length === 0 && (
      <div className="empty">
        Nenhuma planta com esse filtro. Tente outro clima ou termo.
      </div>
    )}
  </section>
)

export default PlantGrid
