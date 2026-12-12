export const writeRequest = async (url, method, body) => {
    const tokenResponse = await fetch('/api/security/csrf')
    const { token } = await tokenResponse.json()

    const headers = { 'X-CSRF-TOKEN': token }
    if (body !== undefined) {
        headers['Content-Type'] = 'application/json'
    }

    return fetch(url, {
        method,
        headers,
        body: body !== undefined ? JSON.stringify(body) : undefined,
    })
}