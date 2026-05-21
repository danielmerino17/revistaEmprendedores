import { Link } from 'react-router-dom'

export default function IssueCard({ issue }) {
  const issueId = issue.slug || issue.id

  return (
      <Link
          to={`/historico/${issueId}`}
          state={{ issue }}
          className="group block overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#b4001e]/30 hover:shadow-md"
      >
        <div className="flex min-h-[360px] items-center justify-center bg-neutral-50 p-5">
          <div className="flex w-full items-center justify-center rounded-xl bg-white p-4 shadow-sm">
            {issue.cover ? (
                <img
                    src={issue.cover}
                    alt={issue.title}
                    className="h-auto max-h-[300px] w-auto max-w-full object-contain transition duration-200 group-hover:scale-[1.02]"
                />
            ) : (
                <div className="flex h-[300px] w-full items-center justify-center rounded-xl bg-neutral-100 text-center text-sm font-medium text-neutral-500">
                  Sin portada disponible
                </div>
            )}
          </div>
        </div>

        <div className="space-y-3 p-5">
          <div>
            <h3 className="text-xl font-semibold text-neutral-900 transition group-hover:text-[#b4001e]">
              {issue.title}
            </h3>

            <p className="mt-1 text-sm text-neutral-500">
              {issue.description || 'Número de la revista Emprendedores UNAM'}
            </p>
          </div>

          <span className="inline-block text-sm font-semibold text-[#b4001e]">
          Ver número
        </span>
        </div>
      </Link>
  )
}