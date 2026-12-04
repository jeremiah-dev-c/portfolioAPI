import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { deleteProject } from '../api/projects'

const ProjectActions = ({ id }) => {
    const { isEditor } = useAuth()
    const navigate = useNavigate()
    const [error, setError] = useState(null)

    if (!isEditor) {
        return null
    }

    const handleDelete = async () => {
        if (!window.confirm('Weet je zeker dat je dit project wilt verwijderen?')) {
            return
        }
        try {
            await deleteProject(id)
            navigate('/projects', { state: { melding: 'Project verwijderd.' } })
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <div className="acties">
            <Link to={`/projects/${id}/edit`}>Wijzigen</Link>
            <button type="button" onClick={handleDelete}>Verwijderen</button>
            {error && <p className="status status-fout" role="alert">{error}</p>}
        </div>
    )
}

export default ProjectActions