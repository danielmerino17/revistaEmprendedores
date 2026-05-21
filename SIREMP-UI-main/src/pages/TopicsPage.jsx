import { Link } from 'react-router-dom'
import SectionTitle from '../components/common/SectionTitle'
import { topics } from '../data/topics'

export default function TopicsPage() {
  return (
    <div className="space-y-8">
      <SectionTitle
        title="Temáticas"
        subtitle="Explora las principales áreas de contenido de la revista Emprendedores UNAM."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {topics.map((topic) => (
          <Link
            key={topic.slug}
            to={`/tematicas/${topic.slug}`}
            className="group block rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#b4001e]/30 hover:shadow-md"
          >
            <h3 className="text-2xl font-bold text-neutral-900 transition group-hover:text-[#b4001e]">
              {topic.title}
            </h3>

            <p className="mt-4 text-base leading-8 text-neutral-600">
              {topic.description}
            </p>

            <span className="mt-5 inline-block text-sm font-semibold text-[#b4001e]">
              Explorar temática
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}