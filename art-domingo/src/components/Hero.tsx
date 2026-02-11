const Hero = () => (
  <section className="max-w-[1400px] mx-auto px-8 py-20 md:py-32">
    <div className="max-w-4xl mx-auto text-center space-y-8">
      <div className="space-y-4">
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--atlas-charcoal)',
            margin: 0,
          }}
        >
          Um museu vivo da flora brasileira
        </h1>

        <div className="h-1 w-24 mx-auto bg-[var(--atlas-sage)] rounded-full" />
      </div>

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 'clamp(1.125rem, 2vw, 1.375rem)',
          lineHeight: 1.7,
          color: 'var(--atlas-charcoal-soft)',
          maxWidth: '42rem',
          margin: '0 auto',
          fontWeight: 300,
        }}
      >
        Explore uma coleção curatorial de espécies botânicas brasileiras, onde cada planta é apresentada
        como uma obra de arte viva, acompanhada de suas histórias, origens e cuidados.
      </p>

      <div className="flex flex-wrap justify-center gap-12 pt-8">
        <div className="text-center">
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.5rem',
              fontWeight: 600,
              color: 'var(--atlas-sage)',
              lineHeight: 1,
            }}
          >
            150+
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--atlas-charcoal-soft)', marginTop: '0.5rem' }}>
            Espécies catalogadas
          </p>
        </div>

        <div className="text-center">
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.5rem',
              fontWeight: 600,
              color: 'var(--atlas-sage)',
              lineHeight: 1,
            }}
          >
            6
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--atlas-charcoal-soft)', marginTop: '0.5rem' }}>
            Biomas brasileiros
          </p>
        </div>

        <div className="text-center">
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.5rem',
              fontWeight: 600,
              color: 'var(--atlas-sage)',
              lineHeight: 1,
            }}
          >
            500+
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--atlas-charcoal-soft)', marginTop: '0.5rem' }}>
            Anos de biodiversidade
          </p>
        </div>
      </div>
    </div>
  </section>
)

export default Hero
