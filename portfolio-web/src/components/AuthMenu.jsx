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
            <>
                <li><Link to="/login">Inloggen</Link></li>
                <li><Link to="/register">Registreren</Link></li>
            </>
        )
    }

    const handleLogout = async () => {
        await logout()
        navigate('/')
    }

    return (
        <>
            <li><span>{user.email} ({user.roles.join(', ')})</span></li>
            <li><button type="button" onClick={handleLogout}>Uitloggen</button></li>
        </>
    )
}

export default AuthMenu