import type { PetFilter, PetSafety } from '../types/plant'

export const petLabels: Record<PetSafety, string> = {
  safe: 'Seguro para pets',
  toxic: 'Tóxica para pets',
  unknown: 'Sem dados para pets',
}

export const petFilterOptions: PetFilter[] = ['todos', 'safe', 'toxic', 'unknown']
