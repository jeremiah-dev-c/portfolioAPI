import { getErrorMessage } from './errors'

export const getBlogposts = async () => {
    const response = await fetch('/api/blogposts')

    if (!response.ok) {
        throw new Error(`Blogposts ophalen mislukt (status ${response.status})`)
    }

    return response.json()
}

export const getBlogpost = async (id) => {
    const response = await fetch(`/api/blogposts/${id}`)

    if (response.status === 404) {
        return null
    }

    if (!response.ok) {
        throw new Error(`Blogpost ophalen mislukt (status ${response.status})`)
    }

    return response.json()
}

export const createBlogpost = async (blogpost) => {
    const response = await fetch('/api/blogposts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blogpost),
    })
    if (!response.ok) {
        throw new Error(await getErrorMessage(response))
    }
    return response.json()
}

export const updateBlogpost = async (id, blogpost) => {
    const response = await fetch(`/api/blogposts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blogpost),
    })
    if (!response.ok) {
        throw new Error(await getErrorMessage(response))
    }
    return response.json()
}

export const deleteBlogpost = async (id) => {
    const response = await fetch(`/api/blogposts/${id}`, { method: 'DELETE' })
    if (!response.ok) {
        throw new Error(await getErrorMessage(response))
    }
}