import { getErrorMessage } from './errors'
import { writeRequest } from './http'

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

export const createProject = async (project) => {
    const response = await writeRequest('/api/projects', 'POST', project)
    if (!response.ok) {
        throw new Error(await getErrorMessage(response))
    }
    return response.json()
}

export const updateProject = async (id, project) => {
    const response = await writeRequest(`/api/projects/${id}`, 'PUT', project)
    if (!response.ok) {
        throw new Error(await getErrorMessage(response))
    }
    return response.json()
}

export const deleteProject = async (id) => {
    const response = await writeRequest(`/api/projects/${id}`, 'DELETE')
    if (!response.ok) {
        throw new Error(await getErrorMessage(response))
    }
}