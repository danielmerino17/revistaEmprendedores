import { Link, useParams } from 'react-router-dom'
import SectionTitle from '../components/common/SectionTitle'
import { topics } from '../data/topics'

export default function TopicDetailPage() {
  const { slug } = useParams()
  const topic = topics.find((item) => item.slug === slug)

  if (!topic) {
    return (
      <div className="space-y-6">
        <SectionTitle
          title="Temática no encontrada"
          subtitle="La categoría que buscas no existe o aún no ha sido configurada."
        />

        <Link
          to="/tematicas"
          className="inline-flex rounded-xl bg-[#b4001e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8f0018]"
        >
          Volver a temáticas
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <SectionTitle
        title={topic.title}
        subtitle={topic.description}
      />

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-neutral-900">
          Contenido relacionado
        </h2>

        <p className="mt-4 leading-7 text-neutral-600">
          Aquí podrás mostrar en el futuro los artículos, números o recursos
          relacionados con la temática <strong>{topic.title}</strong>.
        </p>

        <div className="mt-6">
          <Link
            to="/tematicas"
            className="inline-flex rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50"
          >
            Volver a temáticas
          </Link>
        </div>
      </section>
    </div>
  )
}