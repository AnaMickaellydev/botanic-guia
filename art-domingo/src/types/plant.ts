export type PetSafety = 'safe' | 'toxic' | 'unknown'

export type PetFilter = PetSafety | 'todos'

export type PlantSource = {
  author: string
  page: string
  license: string
}

export type Plant = {
  name: string
  latin: string
  type: string
  biome: string
  region: string
  light: string
  watering: string
  climate: string
  petSafety: PetSafety
  history: string
  curiosity: string
  image: string
  source: PlantSource
}
