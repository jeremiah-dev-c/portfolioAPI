import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBlogpost } from '../api/blogposts.js'
import BlogpostActions from '../components/BlogpostActions.jsx'

const BlogpostDetail = ({ id }) => {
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
        return <p className="status status-fout" role="alert">Er ging iets mis: {error}</p>
    }

    if (!blogpost) {
        return (
            <p className="status">
                Deze blogpost bestaat niet. <Link to="/blogposts">Terug naar de blog</Link>
            </p>
        )
    }

    return (
        <article className="detail">
            <Link to="/blogposts">← Alle blogposts</Link>
            <h1>{blogpost.titel}</h1>
            <p className="meta">
                {new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')}
            </p>
            <p className="inhoud">{blogpost.inhoud}</p>
            <BlogpostActions id={blogpost.id} />
        </article>
    )
}

const BlogpostDetailPage = () => {
    const { id } = useParams()
    return <BlogpostDetail key={id} id={id} />
}

export default BlogpostDetailPage