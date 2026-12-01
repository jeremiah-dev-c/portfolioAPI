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