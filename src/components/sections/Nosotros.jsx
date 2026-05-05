const stats = [
  { value: "100%", label: "Presencia local en Acapulco" },
  { value: "6", label: "Servicios integrales" },
]

export default function Nosotros() {
  return (
    <section id="nosotros" className="bg-brand-navy py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-teal">Por qué elegirnos</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            Tu aliado tecnológico en Acapulco
          </h2>
          <p className="mt-5 text-base leading-relaxed text-white/75">
            Combinamos experiencia técnica, atención cercana y respuesta rápida para que tu operación nunca se
            detenga.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-10 gap-x-6 lg:grid-cols-2">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-5xl font-semibold tracking-tight text-brand-teal sm:text-6xl">{stat.value}</p>
              <p className="mt-3 text-sm text-white/75">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}