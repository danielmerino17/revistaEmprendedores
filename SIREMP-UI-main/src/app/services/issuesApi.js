const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api'

export async function getIssues() {
  const response = await fetch(`${API_BASE_URL}/issues`)

  if (!response.ok) {
    throw new Error('No se pudieron obtener los números')
  }

  const result = await response.json()
  return result.data
}

export async function getCurrentIssue() {
  const response = await fetch(`${API_BASE_URL}/current-issue`)

  if (!response.ok) {
    throw new Error('No se pudo obtener el número actual')
  }

  const result = await response.json()
  return result.data
}

export async function getIssueById(id) {
  const issues = await getIssues()

  return issues.find(
    (issue) =>
      String(issue.slug) === String(id) ||
      String(issue.id) === String(id)
  )
}