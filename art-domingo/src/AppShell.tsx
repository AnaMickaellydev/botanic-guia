import { useMemo, useState } from 'react'
import plantsData from './data/plants'
import FilterPanel, { type FilterState } from './components/FilterPanel'
import Footer from './components/Footer'
import Hero from './components/Hero'
import PlantCarousel from './components/PlantCarousel'
import PlantCollection from './components/PlantCollection'
import Topbar from './components/Topbar'
import type { Plant as FigmaPlant } from './components/PlantCard'
import { normalizePlants } from './utils/plants'

const plants = normalizePlants(plantsData)

const mapLight = (value: string) => {
  const normalized = value.toLowerCase()
  if (normalized.includes('meia')) return 'Meia-sombra'
  if (normalized.includes('sombra')) return 'Sombra'
  if (normalized.includes('sol')) return 'Sol pleno'
  return 'Sol pleno'
}

const mapWater = (value: string) => {
  const normalized = value.toLowerCase()
  if (normalized.includes('rara') || normalized.includes('pouca') || normalized.includes('baixa'))
    return 'Baixa'
  if (normalized.includes('alta') || normalized.includes('encharcado')) return 'Alta'
  return 'Moderada'
}

function AppShell() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    biome: 'todos',
    light: 'todos',
    water: 'todos',
  })

  const figmaPlants = useMemo<FigmaPlant[]>(
    () =>
      plants.map((plant, index) => ({
        id: `${index + 1}`,
        name: plant.name,
        scientificName: plant.latin,
        image: plant.image,
        biome: plant.biome,
        light: mapLight(plant.light),
        water: mapWater(plant.watering),
        temperature: plant.climate,
        origin: plant.region,
        description: plant.history,
        curiosity: plant.curiosity,
      })),
    [plants],
  )

  const filteredPlants = useMemo(() => {
    return figmaPlants.filter((plant) => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesName = plant.name.toLowerCase().includes(searchLower)
        const matchesScientific = plant.scientificName.toLowerCase().includes(searchLower)
        if (!matchesName && !matchesScientific) return false
      }

      if (filters.biome !== 'todos' && plant.biome !== filters.biome) {
        return false
      }

      if (filters.light !== 'todos' && plant.light !== filters.light) {
        return false
      }

      if (filters.water !== 'todos' && plant.water !== filters.water) {
        return false
      }

      return true
    })
  }, [filters, figmaPlants])

  const carouselItems = useMemo(
    () =>
      figmaPlants.slice(0, 6).map((plant) => ({
        id: plant.id,
        image: plant.image,
        name: plant.name,
        scientificName: plant.scientificName,
        biome: plant.biome,
      })),
    [figmaPlants],
  )

  return (
    <div className="min-h-screen bg-[var(--atlas-offwhite)]">
      <Topbar />
      <Hero />
      <PlantCarousel items={carouselItems} />
      <FilterPanel onFilterChange={setFilters} />
      <PlantCollection plants={filteredPlants} />
      <Footer />
    </div>
  )
}

export default AppShell
