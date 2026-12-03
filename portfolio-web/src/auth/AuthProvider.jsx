import { useEffect, useState } from 'react'
import { AuthContext } from './AuthContext'
import { getMe, login as apiLogin, logout as apiLogout } from '../api/auth'

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let ignore = false
        getMe()
            .then((me) => {
                if (!ignore) setUser(me)
            })
            .catch(() => {
                if (!ignore) setUser(null)
            })
            .finally(() => {
                if (!ignore) setLoading(false)
            })
        return () => {
            ignore = true
        }
    }, [])

    const login = async (email, password) => {
        await apiLogin(email, password)
        setUser(await getMe())
    }

    const logout = async () => {
        await apiLogout()
        setUser(null)
    }

    const isEditor = user !== null && (user.roles.includes('Editor') || user.roles.includes('Admin'))

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, isEditor }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider