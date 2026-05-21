import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import SectionTitle from '../components/common/SectionTitle'
import { getIssueById } from '../app/services/issuesApi'

export default function IssueDetailPage() {
    const { id } = useParams()
    const location = useLocation()

    const [issue, setIssue] = useState(location.state?.issue || null)
    const [loading, setLoading] = useState(!location.state?.issue)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (issue) return

        async function loadIssue() {
            try {
                const data = await getIssueById(id)
                setIssue(data)
            } catch (err) {
                console.error(err)
                setError('No se pudo cargar este número.')
            } finally {
                setLoading(false)
            }
        }

        loadIssue()
    }, [id, issue])

    if (loading) {
        return <p>Cargando número...</p>
    }

    if (error || !issue) {
        return (
            <div className="space-y-6">
                <SectionTitle
                    title="Número no encontrado"
                    subtitle="La edición que buscas no existe o no se pudo cargar."
                />

                <Link
                    to="/historico"
                    className="inline-flex rounded-xl bg-[#b4001e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8f0018]"
                >
                    Volver al histórico
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <SectionTitle
                title={issue.title}
                subtitle={issue.description || 'Revista Emprendedores UNAM'}
            />

            <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
                <div className="grid gap-8 md:grid-cols-[280px_1fr] md:items-start">
                    <div className="flex justify-center rounded-2xl bg-neutral-50 p-5">
                        {issue.cover ? (
                            <img
                                src={issue.cover}
                                alt={issue.title}
                                className="h-auto max-h-[420px] w-auto max-w-full object-contain"
                            />
                        ) : (
                            <div className="flex h-[320px] w-full items-center justify-center rounded-xl bg-neutral-100 text-sm text-neutral-500">
                                Sin portada disponible
                            </div>
                        )}
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-neutral-900">
                            {issue.title}
                        </h2>

                        <p className="mt-4 text-base leading-8 text-neutral-700">
                            {issue.description || 'Número de la revista'}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            {issue.ojsUrl && (
                            <a
                                href={issue.ojsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex rounded-xl bg-[#b4001e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8f0018]"
                            >
                                Leer número completo
                            </a>
                        )}

                            <Link
                                to="/historico"
                                className="inline-flex rounded-xl border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:bg-neutral-50"
                            >
                                Volver al histórico
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}