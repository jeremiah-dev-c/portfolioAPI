import { Link } from 'react-router-dom'

const ProjectCard = ({ project }) => {
    return (
        <article className="card">
            <h2>
                <Link to={`/projects/${project.id}`}>{project.titel}</Link>
            </h2>
            <p>{project.categorie}</p>
            <p>{project.beschrijving}</p>
            <p className="meer" aria-hidden="true">Bekijk project →</p>
        </article>
    )
}

export default ProjectCard