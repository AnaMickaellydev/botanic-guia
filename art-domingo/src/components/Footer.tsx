const Footer = () => (
  <footer className="bg-[var(--atlas-charcoal)] text-[var(--atlas-cream)] mt-20" id="sobre">
    <div className="max-w-[1400px] mx-auto px-8 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12" id="biomas">
        <div>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.5rem',
              fontWeight: 600,
              marginBottom: '1rem',
            }}
          >
            Atlas Botânico
          </h3>
          <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, opacity: 0.8 }}>
            Um museu vivo dedicado à preservação e celebração da flora brasileira. Cada planta conta
            uma história de resistência, beleza e biodiversidade.
          </p>
        </div>

        <div>
          <h4
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Biomas Brasileiros
          </h4>
          <ul style={{ fontSize: '0.9375rem', lineHeight: 2, opacity: 0.8 }}>
            <li>Amazônia</li>
            <li>Mata Atlântica</li>
            <li>Cerrado</li>
            <li>Caatinga</li>
            <li>Pantanal</li>
            <li>Pampa</li>
          </ul>
        </div>

        <div>
          <h4
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              marginBottom: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            Sobre o Projeto
          </h4>
          <p style={{ fontSize: '0.9375rem', lineHeight: 1.7, opacity: 0.8 }}>
            Projeto curatorial desenvolvido para aproximar as pessoas da riqueza botânica brasileira
            através de uma experiência visual elegante e informativa.
          </p>
        </div>
      </div>

      <div className="pt-8 border-t text-center" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
        <p style={{ fontSize: '0.875rem', opacity: 0.6 }}>
          © 2026 Atlas Botânico. Um tributo visual à biodiversidade brasileira.
        </p>
      </div>
    </div>
  </footer>
)

export default Footer
