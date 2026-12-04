import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const AuthMenu = () => {
    const { user, loading, logout } = useAuth()
    const navigate = useNavigate()

    if (loading) {
        return null
    }

    if (!user) {
        return (
            <li className="auth-menu">
                <Link to="/login">Inloggen</Link>
                <Link to="/register">Registreren</Link>
            </li>
        )
    }

    const handleLogout = async () => {
        await logout()
        navigate('/')
    }

    return (
        <li className="auth-menu">
            <span>{user.email} ({user.roles.join(', ')})</span>
            <button type="button" onClick={handleLogout}>Uitloggen</button>
        </li>
    )
}

export default AuthMenu