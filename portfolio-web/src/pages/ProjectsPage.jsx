import { useEffect, useState } from 'react'
import { getProjects } from '../api/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const ProjectsPage = () => {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const location = useLocation()
    const { isEditor } = useAuth()

    useEffect(() => {
        getProjects()
            .then((data) => setProjects(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    return (
        <>
            {location.state?.melding && <p className="status" role="status">{location.state.melding}</p>}
            
            <h1 className="pagina-titel">Projecten</h1>

            {isEditor && (
                <div className="toolbar">
                    <Link className="knop" to="/projects/new">+ Nieuw project</Link>
                </div>
            )}

            {loading && <p className="status" role="status">Laden...</p>}
            {error && (
                <p className="status status-fout" role="alert">
                    Er ging iets mis: {error}
                </p>
            )}
            {!loading && !error && projects.length === 0 && (
                <p className="status">Er zijn nog geen projecten.</p>
            )}

            <section className="projecten">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </section>
        </>
    )
}

export default ProjectsPage