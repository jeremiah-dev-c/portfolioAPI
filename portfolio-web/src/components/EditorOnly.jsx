import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const EditorOnly = ({ children }) => {
    const { user, loading, isEditor } = useAuth()

    if (loading) {
        return <p className="status" role="status">Laden...</p>
    }

    if (!user) {
        return (
            <p className="status status-fout" role="alert">
                401: je bent niet ingelogd. <Link to="/login">Log eerst in</Link>.
            </p>
        )
    }

    if (!isEditor) {
        return (
            <p className="status status-fout" role="alert">
                403: je bent ingelogd als {user.roles.join(', ')}. Alleen een Editor of Admin mag dit.
            </p>
        )
    }

    return children
}

export default EditorOnly