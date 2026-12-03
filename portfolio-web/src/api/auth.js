export const getMe = async () => {
    const response = await fetch('/api/auth/me')
    if (response.status === 401) {
        return null
    }
    if (!response.ok) {
        throw new Error(`Gebruiker ophalen mislukt (status ${response.status})`)
    }
    return response.json()
}

export const register = async (email, password) => {
    const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    })
    if (!response.ok) {
        const errors = await response.json().catch(() => null)
        if (Array.isArray(errors) && errors.length > 0) {
            throw new Error(errors.join(' '))
        }
        throw new Error(`Registreren mislukt (status ${response.status})`)
    }
}

export const login = async (email, password) => {
    const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    })
    if (response.status === 401) {
        throw new Error('E-mail of wachtwoord klopt niet.')
    }
    if (!response.ok) {
        throw new Error(`Inloggen mislukt (status ${response.status})`)
    }
}

export const logout = async () => {
    const response = await fetch('/api/auth/logout', { method: 'POST' })
    if (!response.ok) {
        throw new Error(`Uitloggen mislukt (status ${response.status})`)
    }
}