import type { PetSafety, Plant, PlantSource } from '../types/plant'

const safeString = (value: unknown) => (typeof value === 'string' ? value : '')

const safePetSafety = (value: unknown): PetSafety =>
  value === 'safe' || value === 'toxic' || value === 'unknown' ? value : 'unknown'

const normalizeSource = (source: Partial<PlantSource>): PlantSource => ({
  author: safeString(source.author),
  page: safeString(source.page),
  license: safeString(source.license),
})

const normalizePlant = (plant: Partial<Plant>): Plant => ({
  name: safeString(plant.name),
  latin: safeString(plant.latin),
  type: safeString(plant.type),
  biome: safeString(plant.biome),
  region: safeString(plant.region),
  light: safeString(plant.light),
  watering: safeString(plant.watering),
  climate: safeString(plant.climate),
  petSafety: safePetSafety(plant.petSafety),
  history: safeString(plant.history),
  curiosity: safeString(plant.curiosity),
  image: safeString(plant.image),
  source: normalizeSource(plant.source ?? {}),
})

export const normalizePlants = (plants: Array<Partial<Plant>> = []) =>
  plants.map(normalizePlant).filter((plant) => plant.name && plant.image)
