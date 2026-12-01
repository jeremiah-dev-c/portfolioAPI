export const getProjects = async () => {
    const response = await fetch('/api/projects')

    if (!response.ok) {
        throw new Error(`Projecten ophalen mislukt (status ${response.status})`)
    }

    return response.json()
}

export const getProject = async (id) => {
    const response = await fetch(`/api/projects/${id}`)

    if (response.status === 404) {
        return null
    }

    if (!response.ok) {
        throw new Error(`Project ophalen mislukt (status ${response.status})`)
    }

    return response.json()
}