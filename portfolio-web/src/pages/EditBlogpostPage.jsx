import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getBlogpost, updateBlogpost } from '../api/blogposts'
import EditorOnly from '../components/EditorOnly'
import BlogpostForm from '../components/BlogpostForm'

const EditBlogpost = ({ id }) => {
  const [blogpost, setBlogpost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false
    getBlogpost(id)
      .then((data) => {
        if (!ignore) setBlogpost(data)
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
  if (!blogpost) {
    return <p className="status">Deze blogpost bestaat niet.</p>
  }

  const initial = { titel: blogpost.titel, inhoud: blogpost.inhoud }

  return (
    <BlogpostForm
      initial={initial}
      submitLabel="Wijzigingen opslaan"
      onSubmit={(values) => updateBlogpost(id, values)}
    />
  )
}

const EditBlogpostPage = () => {
  const { id } = useParams()
  return (
    <section className="detail">
      <h1>Blogpost wijzigen</h1>
      <EditorOnly>
        <EditBlogpost key={id} id={id} />
      </EditorOnly>
    </section>
  )
}

export default EditBlogpostPage