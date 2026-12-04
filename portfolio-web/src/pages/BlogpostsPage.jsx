import { useEffect, useState } from 'react'
import { getBlogposts } from '../api/blogposts.js'
import BlogpostCard from '../components/BlogpostCard.jsx'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

const BlogpostsPage = () => {
    const [blogposts, setBlogposts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const location = useLocation()
    const { isEditor } = useAuth()

    useEffect(() => {
        getBlogposts()
            .then((data) => setBlogposts(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    return (
        <>
            {location.state?.melding && <p className="status" role="status">{location.state.melding}</p>}
            
            <h1 className="pagina-titel">Blog</h1>

            {isEditor && (
                <div className="toolbar">
                    <Link className="knop" to="/blogposts/new">+ Nieuwe blogpost</Link>
                </div>
            )}

            {loading && <p className="status" role="status">Laden...</p>}
            {error && (
                <p className="status status-fout" role="alert">
                    Er ging iets mis: {error}
                </p>
            )}
            {!loading && !error && blogposts.length === 0 && (
                <p className="status">Er zijn nog geen blogposts.</p>
            )}

            <section className="blog">
                {blogposts.map((blogpost) => (
                    <BlogpostCard key={blogpost.id} blogpost={blogpost} />
                ))}
            </section>
        </>
    )
}

export default BlogpostsPage