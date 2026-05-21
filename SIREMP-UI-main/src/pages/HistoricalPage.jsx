import { useEffect, useState } from 'react'
import IssueCard from '../components/common/IssueCard'
import SectionTitle from '../components/common/SectionTitle'
import { getIssues } from '../app/services/issuesApi'

export default function HistoricalPage() {
    const [issues, setIssues] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function fetchIssues() {
            try {
                const data = await getIssues()
                setIssues(data)
            } catch (err) {
                setError('Error al cargar los números')
                console.error(err)
            } finally {
                setLoading(false)
            }
        }

        fetchIssues()
    }, [])

    if (loading) {
        return <p>Cargando números...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <div>
            <SectionTitle
                title="Histórico"
                subtitle="Consulta números anteriores de la revista Emprendedores UNAM."
            />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {issues.map((issue) => (
                    <IssueCard key={issue.id} issue={issue} />
                ))}
            </div>
        </div>
    )
}