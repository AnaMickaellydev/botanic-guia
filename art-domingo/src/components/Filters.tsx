import type { ChangeEvent } from 'react'
import type { PetFilter, PetSafety } from '../types/plant'

type FiltersProps = {
  query: string
  onQueryChange: (event: ChangeEvent<HTMLInputElement>) => void
  regionOptions: string[]
  selectedRegion: string
  onRegionChange: (value: string) => void
  typeOptions: string[]
  selectedType: string
  onTypeChange: (value: string) => void
  biomeOptions: string[]
  selectedBiome: string
  onBiomeChange: (value: string) => void
  lightOptions: string[]
  selectedLight: string
  onLightChange: (value: string) => void
  climateOptions: string[]
  selectedClimate: string
  onClimateChange: (value: string) => void
  petFilterOptions: PetFilter[]
  petFilter: PetFilter
  onPetFilterChange: (value: PetFilter) => void
  petLabels: Record<PetSafety, string>
  resultsCount: number
  totalCount: number
  onReset: () => void
}

const Filters = ({
  query,
  onQueryChange,
  regionOptions,
  selectedRegion,
  onRegionChange,
  typeOptions,
  selectedType,
  onTypeChange,
  biomeOptions,
  selectedBiome,
  onBiomeChange,
  lightOptions,
  selectedLight,
  onLightChange,
  climateOptions,
  selectedClimate,
  onClimateChange,
  petFilterOptions,
  petFilter,
  onPetFilterChange,
  petLabels,
  resultsCount,
  totalCount,
  onReset,
}: FiltersProps) => (
  <aside className="sidebar" id="filtros">
    <section className="controls">
      <div className="panel-head">
        <h2>Filtros inteligentes</h2>
        <p>Refine por região, bioma, luz e perfil de cuidado.</p>
      </div>
      <label className="search">
        <span>Buscar</span>
        <input
          type="search"
          placeholder="Nome, bioma, clima ou curiosidade..."
          value={query}
          onChange={onQueryChange}
        />
      </label>
      <div className="filters">
        <div className="filter-group">
          <span className="filter-label">Região</span>
          <div className="chips">
            {regionOptions.map((region) => (
              <button
                key={region}
                type="button"
                className={`chip ${selectedRegion === region ? 'is-active' : ''}`}
                onClick={() => onRegionChange(region)}
              >
                {region === 'todos' ? 'Todas' : region}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Tipo</span>
          <div className="chips">
            {typeOptions.map((type) => (
              <button
                key={type}
                type="button"
                className={`chip ${selectedType === type ? 'is-active' : ''}`}
                onClick={() => onTypeChange(type)}
              >
                {type === 'todos' ? 'Todos' : type}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Bioma</span>
          <div className="chips">
            {biomeOptions.map((biome) => (
              <button
                key={biome}
                type="button"
                className={`chip ${selectedBiome === biome ? 'is-active' : ''}`}
                onClick={() => onBiomeChange(biome)}
              >
                {biome === 'todos' ? 'Todos' : biome}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Luz</span>
          <div className="chips">
            {lightOptions.map((light) => (
              <button
                key={light}
                type="button"
                className={`chip ${selectedLight === light ? 'is-active' : ''}`}
                onClick={() => onLightChange(light)}
              >
                {light === 'todos' ? 'Todas' : light}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Clima</span>
          <div className="chips">
            {climateOptions.map((climate) => (
              <button
                key={climate}
                type="button"
                className={`chip ${selectedClimate === climate ? 'is-active' : ''}`}
                onClick={() => onClimateChange(climate)}
              >
                {climate === 'todos' ? 'Todos' : climate}
              </button>
            ))}
          </div>
        </div>
        <div className="filter-group">
          <span className="filter-label">Pets</span>
          <div className="chips">
            {petFilterOptions.map((value) => (
              <button
                key={value}
                type="button"
                className={`chip ${petFilter === value ? 'is-active' : ''}`}
                onClick={() => onPetFilterChange(value)}
              >
                {value === 'todos' ? 'Todos' : petLabels[value]}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="results-row">
        <span>
          Mostrando <strong>{resultsCount}</strong> de {totalCount} espécies
        </span>
        <button type="button" className="reset" onClick={onReset}>
          Limpar filtros
        </button>
      </div>
    </section>
  </aside>
)

export default Filters
