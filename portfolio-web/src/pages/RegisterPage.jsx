import { useState } from 'react'
import { Link } from 'react-router-dom'
import { register } from '../api/auth'

const RegisterPage = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)
    const [done, setDone] = useState(false)
    const [submitting, setSubmitting] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError(null)
        setSubmitting(true)
        try {
            await register(email, password)
            setDone(true)
        } catch (err) {
            setError(err.message)
        } finally {
            setSubmitting(false)
        }
    }

    if (done) {
        return (
            <section className="detail">
                <h1>Registreren</h1>
                <p className="status" role="status">
                    Je account is gemaakt. Je kunt nu <Link to="/login">inloggen</Link>.
                </p>
            </section>
        )
    }

    return (
        <section className="detail">
            <h1>Registreren</h1>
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
                    {submitting ? 'Bezig...' : 'Account maken'}
                </button>
            </form>
            {error && <p className="status status-fout" role="alert">{error}</p>}
        </section>
    )
}

export default RegisterPage