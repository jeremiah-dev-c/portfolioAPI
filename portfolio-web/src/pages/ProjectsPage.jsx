import { useEffect, useState } from 'react'
import { getProjects } from '../api/projects.js'
import ProjectCard from '../components/ProjectCard.jsx'

const ProjectsPage = () => {
    const [projects, setProjects] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        getProjects()
            .then((data) => setProjects(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    return (
        <>
            <h1 className="pagina-titel">Projecten</h1>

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