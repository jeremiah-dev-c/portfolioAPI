import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const LoginPage = () => {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError(null)
        setSubmitting(true)
        try {
            await login(email, password)
            navigate('/')
        } catch (err) {
            setError(err.message)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <section className="detail">
            <h1>Inloggen</h1>
            <form onSubmit={handleSubmit}>
                <p>
                    <label htmlFor="email">E-mail</label>
                    <br />
                    <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </p>
                <p>
                    <label htmlFor="password">Wachtwoord</label>
                    <br />
                    <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </p>
                <button type="submit" disabled={submitting}>
                    {submitting ? 'Bezig...' : 'Inloggen'}
                </button>
            </form>
            {error && <p className="status status-fout" role="alert">{error}</p>}
        </section>
    )
}

export default LoginPage