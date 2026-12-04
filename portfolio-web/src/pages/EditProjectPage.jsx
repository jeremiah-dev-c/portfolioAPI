import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProject, updateProject } from '../api/projects'
import EditorOnly from '../components/EditorOnly'
import ProjectForm from '../components/ProjectForm'

const EditProject = ({ id }) => {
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
        return <p className="status status-fout" role="alert">{error}</p>
    }
    if (!project) {
        return <p className="status">Dit project bestaat niet.</p>
    }

    const initial = {
        titel: project.titel,
        beschrijving: project.beschrijving,
        categorie: project.categorie,
        gitHubUrl: project.gitHubUrl,
        datum: project.datum.slice(0, 10),
    }

    return (
        <ProjectForm
            initial={initial}
            submitLabel="Wijzigingen opslaan"
            onSubmit={(values) => updateProject(id, values)}
        />
    )
}

const EditProjectPage = () => {
    const { id } = useParams()
    return (
        <section className="detail">
            <h1>Project wijzigen</h1>
            <EditorOnly>
                <EditProject key={id} id={id} />
            </EditorOnly>
        </section>
    )
}

export default EditProjectPage