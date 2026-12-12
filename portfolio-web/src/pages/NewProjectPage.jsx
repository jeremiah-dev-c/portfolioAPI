import { createProject } from '../api/projects'
import ProjectForm from '../components/ProjectForm'

const initial = {
    titel: '',
    beschrijving: '',
    categorie: '',
    gitHubUrl: '',
    datum: new Date().toISOString().slice(0, 10),
}

const NewProjectPage = () => {
    return (
        <section className="detail">
            <h1>Nieuw project</h1>
            <ProjectForm
                initial={initial}
                submitLabel="Project toevoegen"
                onSubmit={createProject}
                resetAfterSave
            />
        </section>
    )
}

export default NewProjectPage