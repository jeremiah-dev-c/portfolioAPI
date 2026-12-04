import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import { deleteBlogpost } from '../api/blogposts'

const BlogpostActions = ({ id }) => {
    const { isEditor } = useAuth()
    const navigate = useNavigate()
    const [error, setError] = useState(null)

    if (!isEditor) {
        return null
    }

    const handleDelete = async () => {
        if (!window.confirm('Weet je zeker dat je deze blogpost wilt verwijderen?')) {
            return
        }
        try {
            await deleteBlogpost(id)
            navigate('/blogposts', { state: { melding: 'Blogpost verwijderd.' } })
        } catch (err) {
            setError(err.message)
        }
    }

    return (
        <div className="acties">
            <Link to={`/blogposts/${id}/edit`}>Wijzigen</Link>
            <button type="button" onClick={handleDelete}>Verwijderen</button>
            {error && <p className="status status-fout" role="alert">{error}</p>}
        </div>
    )
}

export default BlogpostActions