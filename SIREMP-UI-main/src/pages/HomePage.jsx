import SectionTitle from '../components/common/SectionTitle'
import { issues } from '../data/issues'
import { getCurrentIssue } from '../app/services/ojs'

export default function HomePage() {
  const featuredIssue = issues[0]

  if (!featuredIssue) {
    return <p>No hay números disponibles.</p>
  }

  return (
      <div className="space-y-12">
        <section className="overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[380px_1fr]">
            <div className="flex items-center justify-center bg-neutral-50 p-8">
              <img
                  src={featuredIssue.cover}
                  alt={featuredIssue.title}
                  className="h-auto max-h-[520px] w-auto max-w-full object-contain"
              />
            </div>

            <div className="flex flex-col justify-center bg-gradient-to-br from-[#B4001E]/5 to-white p-8 lg:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B4001E]">
                Número destacado
              </p>

              <h1 className="mt-3 text-3xl font-bold leading-tight text-neutral-900 lg:text-5xl">
                Revista Emprendedores UNAM
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-700">
                Espacio editorial dedicado a la difusión de conocimiento en gestión,
                innovación, emprendimiento, finanzas, marketing y temas estratégicos
                para la comunidad universitaria y profesional.
              </p>

              <div className="mt-6">
                <h2 className="text-2xl font-bold text-neutral-900 lg:text-3xl">
                  {featuredIssue.title}
                </h2>

                <p className="mt-2 text-sm font-medium text-neutral-500">
                  {featuredIssue.volume} · {featuredIssue.year}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-neutral-700">
                  {featuredIssue.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                    href="/historico"
                    className="inline-flex items-center justify-center rounded-xl bg-[#B4001E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8f0018]"
                >
                  Ver números anteriores
                </a>

                <a
                    href="/historico"
                    className="inline-flex items-center justify-center rounded-xl border border-[#B4001E] px-5 py-3 text-sm font-semibold text-[#B4001E] transition hover:bg-[#B4001E]/10"
                >
                  Ver número actual
                </a>

                <a
                    href="/tematicas"
                    className="inline-flex items-center justify-center rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50"
                >
                  Explorar temáticas
                </a>
              </div>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle
              title="Último número"
              subtitle="Consulta la edición más reciente de la revista."
          />

          <article className="rounded-2xl border border-[#B4001E]/15 bg-[#B4001E]/5 p-6">
            <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
              <div className="flex items-center justify-center rounded-2xl bg-white p-4 shadow-sm">
                <img
                    src={featuredIssue.cover}
                    alt={featuredIssue.title}
                    className="h-auto max-h-[320px] w-auto max-w-full object-contain"
                />
              </div>

              <div>
                <h3 className="text-2xl font-bold text-neutral-900">
                  {featuredIssue.title}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {featuredIssue.volume} · {featuredIssue.year}
                </p>

                <p className="mt-4 text-sm leading-7 text-neutral-700">
                  {featuredIssue.description}
                </p>

                <div className="mt-6">
                  <button
                      onClick={() => window.open(getCurrentIssue(), '_blank')}
                      className="inline-flex items-center justify-center rounded-xl bg-[#B4001E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8f0018]"
                  >
                    Leer este número en OJS
                  </button>
                </div>
              </div>
            </div>
          </article>
        </section>
      </div>
  )
}