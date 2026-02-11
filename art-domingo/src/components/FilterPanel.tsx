import { useState } from 'react'
import { Filter, Search } from 'lucide-react'

type FilterPanelProps = {
  onFilterChange: (filters: FilterState) => void
}

export type FilterState = {
  search: string
  biome: string
  light: string
  water: string
}

const FilterPanel = ({ onFilterChange }: FilterPanelProps) => {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    biome: 'todos',
    light: 'todos',
    water: 'todos',
  })

  const [isExpanded, setIsExpanded] = useState(false)

  const handleChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const biomes = [
    { value: 'todos', label: 'Todos os Biomas' },
    { value: 'Amazônia', label: 'Amazônia' },
    { value: 'Mata Atlântica', label: 'Mata Atlântica' },
    { value: 'Cerrado', label: 'Cerrado' },
    { value: 'Caatinga', label: 'Caatinga' },
    { value: 'Pantanal', label: 'Pantanal' },
    { value: 'Pampa', label: 'Pampa' },
  ]

  const lightLevels = [
    { value: 'todos', label: 'Qualquer Luminosidade' },
    { value: 'Sol pleno', label: 'Sol Pleno' },
    { value: 'Meia-sombra', label: 'Meia-sombra' },
    { value: 'Sombra', label: 'Sombra' },
  ]

  const waterLevels = [
    { value: 'todos', label: 'Qualquer Rega' },
    { value: 'Baixa', label: 'Baixa' },
    { value: 'Moderada', label: 'Moderada' },
    { value: 'Alta', label: 'Alta' },
  ]

  return (
    <section id="colecao" className="max-w-[1400px] mx-auto px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              fontWeight: 600,
              color: 'var(--atlas-charcoal)',
              marginBottom: '0.25rem',
            }}
          >
            Coleção Completa
          </h2>
          <p style={{ color: 'var(--atlas-charcoal-soft)', fontSize: '0.9375rem' }}>
            Navegue pelo catálogo completo da flora brasileira
          </p>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--atlas-sand)] hover:bg-[var(--atlas-sage)] transition-colors duration-300 group md:hidden"
        >
          <Filter className="w-4 h-4 text-[var(--atlas-charcoal)] group-hover:text-white transition-colors" />
          <span
            style={{ fontSize: '0.875rem' }}
            className="text-[var(--atlas-charcoal)] group-hover:text-white transition-colors"
          >
            Filtros
          </span>
        </button>
      </div>

      <div
        className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded || 'md:block'}`}
        style={{ maxHeight: isExpanded ? '500px' : '0', display: isExpanded ? 'block' : 'none' }}
      >
        <div className="md:block">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--atlas-sand)]">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="md:col-span-4">
                <label
                  htmlFor="search"
                  style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: 'var(--atlas-charcoal)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Buscar planta
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--atlas-charcoal-soft)]" />
                  <input
                    id="search"
                    type="text"
                    placeholder="Nome popular ou científico..."
                    value={filters.search}
                    onChange={(event) => handleChange('search', event.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors"
                    style={{ fontSize: '0.9375rem' }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="biome"
                  style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: 'var(--atlas-charcoal)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Bioma
                </label>
                <select
                  id="biome"
                  value={filters.biome}
                  onChange={(event) => handleChange('biome', event.target.value)}
                  className="w-full px-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors cursor-pointer"
                  style={{ fontSize: '0.9375rem' }}
                >
                  {biomes.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="light"
                  style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: 'var(--atlas-charcoal)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Luminosidade
                </label>
                <select
                  id="light"
                  value={filters.light}
                  onChange={(event) => handleChange('light', event.target.value)}
                  className="w-full px-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors cursor-pointer"
                  style={{ fontSize: '0.9375rem' }}
                >
                  {lightLevels.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="water"
                  style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    color: 'var(--atlas-charcoal)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Necessidade de água
                </label>
                <select
                  id="water"
                  value={filters.water}
                  onChange={(event) => handleChange('water', event.target.value)}
                  className="w-full px-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors cursor-pointer"
                  style={{ fontSize: '0.9375rem' }}
                >
                  {waterLevels.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => {
                    const resetFilters = {
                      search: '',
                      biome: 'todos',
                      light: 'todos',
                      water: 'todos',
                    }
                    setFilters(resetFilters)
                    onFilterChange(resetFilters)
                  }}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--atlas-sage)] hover:bg-[var(--atlas-moss)] text-white transition-colors duration-300"
                  style={{ fontSize: '0.9375rem', fontWeight: 500 }}
                >
                  Limpar filtros
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:block">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-[var(--atlas-sand)]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-4">
              <label
                htmlFor="search-desktop"
                style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'var(--atlas-charcoal)',
                  marginBottom: '0.5rem',
                }}
              >
                Buscar planta
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--atlas-charcoal-soft)]" />
                <input
                  id="search-desktop"
                  type="text"
                  placeholder="Nome popular ou científico..."
                  value={filters.search}
                  onChange={(event) => handleChange('search', event.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors"
                  style={{ fontSize: '0.9375rem' }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="biome-desktop"
                style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'var(--atlas-charcoal)',
                  marginBottom: '0.5rem',
                }}
              >
                Bioma
              </label>
              <select
                id="biome-desktop"
                value={filters.biome}
                onChange={(event) => handleChange('biome', event.target.value)}
                className="w-full px-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors cursor-pointer"
                style={{ fontSize: '0.9375rem' }}
              >
                {biomes.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="light-desktop"
                style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'var(--atlas-charcoal)',
                  marginBottom: '0.5rem',
                }}
              >
                Luminosidade
              </label>
              <select
                id="light-desktop"
                value={filters.light}
                onChange={(event) => handleChange('light', event.target.value)}
                className="w-full px-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors cursor-pointer"
                style={{ fontSize: '0.9375rem' }}
              >
                {lightLevels.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="water-desktop"
                style={{
                  display: 'block',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'var(--atlas-charcoal)',
                  marginBottom: '0.5rem',
                }}
              >
                Necessidade de água
              </label>
              <select
                id="water-desktop"
                value={filters.water}
                onChange={(event) => handleChange('water', event.target.value)}
                className="w-full px-4 py-3 bg-[var(--atlas-cream)] rounded-xl border border-transparent focus:border-[var(--atlas-sage)] focus:outline-none transition-colors cursor-pointer"
                style={{ fontSize: '0.9375rem' }}
              >
                {waterLevels.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end md:col-span-4">
              <button
                onClick={() => {
                  const resetFilters = {
                    search: '',
                    biome: 'todos',
                    light: 'todos',
                    water: 'todos',
                  }
                  setFilters(resetFilters)
                  onFilterChange(resetFilters)
                }}
                className="px-6 py-3 rounded-xl bg-[var(--atlas-sage)] hover:bg-[var(--atlas-moss)] text-white transition-colors duration-300"
                style={{ fontSize: '0.9375rem', fontWeight: 500 }}
              >
                Limpar filtros
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FilterPanel
