import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProject } from '../api/projects.js'
import ProjectActions from '../components/ProjectActions.jsx'

const ProjectDetail = ({ id }) => {
    const [project, setProject] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        let ignore = false

        getProject(id)
            .then((data) => {
                if (!ignore) setProject(data)
            })
            .catch((err) => {
                if (!ignore) setError(err.message)
            })
            .finally(() => {
                if (!ignore) setLoading(false)
            })

        return () => {
            ignore = true
        }
    }, [id])

    if (loading) {
        return <p className="status" role="status">Laden...</p>
    }

    if (error) {
        return <p className="status status-fout" role="alert">Er ging iets mis: {error}</p>
    }

    if (!project) {
        return (
            <p className="status">
                Dit project bestaat niet. <Link to="/projects">Terug naar de projecten</Link>
            </p>
        )
    }

    return (
        <article className="detail">
            <Link to="/projects">← Alle projecten</Link>
            <h1>{project.titel}</h1>
            <p className="meta">
                {project.categorie} · {new Date(project.datum).toLocaleDateString('nl-NL')}
            </p>
            <p>{project.beschrijving}</p>
            <a href={project.gitHubUrl} target="_blank" rel="noreferrer">
                Bekijk op GitHub
            </a>
            <ProjectActions id={project.id} />
        </article>
    )
}

const ProjectDetailPage = () => {
    const { id } = useParams()
    return <ProjectDetail key={id} id={id} />
}

export default ProjectDetailPage