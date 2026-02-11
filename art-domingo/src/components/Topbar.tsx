import { Info, Leaf } from 'lucide-react'

const Topbar = () => (
  <header className="sticky top-0 z-50 bg-[var(--atlas-offwhite)]/80 backdrop-blur-md border-b border-[var(--atlas-sand)]">
    <div className="max-w-[1400px] mx-auto px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[var(--atlas-sage)] rounded-full flex items-center justify-center">
          <Leaf className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.25rem',
              fontWeight: 600,
              letterSpacing: '-0.01em',
              margin: 0,
            }}
          >
            Atlas Botânico
          </h1>
          <p style={{ fontSize: '0.75rem', color: 'var(--atlas-charcoal-soft)', margin: 0 }}>
            Flora Brasileira
          </p>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-8">
        <a
          href="#colecao"
          style={{
            fontSize: '0.9375rem',
            color: 'var(--atlas-charcoal)',
            textDecoration: 'none',
            transition: 'color 0.3s',
          }}
          onMouseEnter={(event) => {
            event.currentTarget.style.color = 'var(--atlas-moss)'
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.color = 'var(--atlas-charcoal)'
          }}
        >
          Coleção
        </a>
        <a
          href="#biomas"
          style={{
            fontSize: '0.9375rem',
            color: 'var(--atlas-charcoal)',
            textDecoration: 'none',
            transition: 'color 0.3s',
          }}
          onMouseEnter={(event) => {
            event.currentTarget.style.color = 'var(--atlas-moss)'
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.color = 'var(--atlas-charcoal)'
          }}
        >
          Biomas
        </a>
        <a
          href="#sobre"
          style={{
            fontSize: '0.9375rem',
            color: 'var(--atlas-charcoal)',
            textDecoration: 'none',
            transition: 'color 0.3s',
          }}
          onMouseEnter={(event) => {
            event.currentTarget.style.color = 'var(--atlas-moss)'
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.color = 'var(--atlas-charcoal)'
          }}
        >
          Sobre
        </a>
      </nav>

      <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--atlas-sand)] hover:bg-[var(--atlas-sage)] transition-colors duration-300 group">
        <Info className="w-4 h-4 text-[var(--atlas-charcoal)] group-hover:text-white transition-colors" />
        <span
          style={{ fontSize: '0.875rem', color: 'var(--atlas-charcoal)' }}
          className="group-hover:text-white transition-colors"
        >
          Curadoria
        </span>
      </button>
    </div>
  </header>
)

export default Topbar
