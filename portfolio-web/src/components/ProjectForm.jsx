import { useState } from 'react'

const ProjectForm = ({ initial, submitLabel, onSubmit, resetAfterSave }) => {
    const [values, setValues] = useState(initial)
    const [error, setError] = useState(null)
    const [saved, setSaved] = useState(false)
    const [submitting, setSubmitting] = useState(false)

    const handleChange = (event) => {
        setValues({ ...values, [event.target.name]: event.target.value })
        setSaved(false)
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError(null)
        setSaved(false)
        setSubmitting(true)
        try {
            await onSubmit(values)
            setSaved(true)
            if (resetAfterSave) {
                setValues(initial)
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <p>
                <label htmlFor="titel">Titel</label>
                <input id="titel" name="titel" value={values.titel} onChange={handleChange} />
            </p>
            <p>
                <label htmlFor="beschrijving">Beschrijving</label>
                <textarea id="beschrijving" name="beschrijving" rows="4" value={values.beschrijving} onChange={handleChange} />
            </p>
            <p>
                <label htmlFor="categorie">Categorie</label>
                <input id="categorie" name="categorie" value={values.categorie} onChange={handleChange} />
            </p>
            <p>
                <label htmlFor="gitHubUrl">GitHub-link</label>
                <input id="gitHubUrl" name="gitHubUrl" value={values.gitHubUrl} onChange={handleChange} />
            </p>
            <p>
                <label htmlFor="datum">Datum</label>
                <input id="datum" name="datum" type="date" value={values.datum} onChange={handleChange} />
            </p>
            <button type="submit" disabled={submitting}>
                {submitting ? 'Bezig...' : submitLabel}
            </button>
            {error && <p className="status status-fout" role="alert">{error}</p>}
            {saved && <p className="status" role="status">Project opgeslagen.</p>}
        </form>
    )
}

export default ProjectForm