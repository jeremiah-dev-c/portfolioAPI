export const getProjects = async () => {
    const response = await fetch('/api/projects')

    if (!response.ok) {
        throw new Error(`Projecten ophalen mislukt (status ${response.status})`)
    }

    return response.json()
}