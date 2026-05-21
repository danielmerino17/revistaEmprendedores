import { Link } from 'react-router-dom'
import { issues } from '../../data/issues'

export default function Sidebar() {
  const featuredIssue = issues[0]

  return (
    <div className="space-y-5">
      
      {/* Accesos rápidos */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-neutral-900">
          Accesos rápidos
        </h2>

        <ul className="mt-4 space-y-3 text-sm">
          <li>
            <Link
              to="/"
              className="block rounded-lg px-3 py-2 text-neutral-700 transition hover:bg-neutral-50 hover:text-[#B4001E]"
            >
              Inicio
            </Link>
          </li>
          <li>
            <Link
              to="/historico"
              className="block rounded-lg px-3 py-2 text-neutral-700 transition hover:bg-neutral-50 hover:text-[#B4001E]"
            >
              Histórico editorial
            </Link>
          </li>
          <li>
            <Link
              to="/tematicas"
              className="block rounded-lg px-3 py-2 text-neutral-700 transition hover:bg-neutral-50 hover:text-[#B4001E]"
            >
              Temáticas
            </Link>
          </li>
          <li>
            <Link
              to="/podcasts"
              className="block rounded-lg px-3 py-2 text-neutral-700 transition hover:bg-neutral-50 hover:text-[#B4001E]"
            >
              Podcasts
            </Link>
          </li>
          <li>
            <Link
              to="/suscripcion"
              className="block rounded-lg px-3 py-2 text-neutral-700 transition hover:bg-neutral-50 hover:text-[#B4001E]"
            >
              Suscripción
            </Link>
          </li>
        </ul>
      </section>

      {/* Número actual */}
      {featuredIssue && (
        <section className="rounded-2xl border border-[#B4001E]/15 bg-[#B4001E]/5 p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B4001E]">
            Número actual
          </p>

          <h2 className="mt-2 text-xl font-bold text-neutral-900">
            {featuredIssue.title}
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            {featuredIssue.volume} · {featuredIssue.year}
          </p>

          <p className="mt-3 text-sm leading-6 text-neutral-700">
            {featuredIssue.description}
          </p>

          <Link
            to="/historico"
            className="mt-4 inline-flex rounded-xl bg-[#B4001E] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#8f0018]"
          >
            Ver ediciones
          </Link>
        </section>
      )}

      {/* Información */}
      <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-neutral-900">
          Sobre la revista
        </h2>

        <p className="mt-3 text-sm leading-6 text-neutral-600">
          Espacio editorial orientado a la difusión de contenidos sobre gestión,
          innovación, emprendimiento, finanzas, marketing y análisis estratégico.
        </p>
      </section>
    </div>
  )
}