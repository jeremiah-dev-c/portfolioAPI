import { Link } from 'react-router-dom'

const BlogpostCard = ({ blogpost }) => {
    const preview =
        blogpost.inhoud.length > 150
            ? blogpost.inhoud.slice(0, 150) + '...'
            : blogpost.inhoud

    return (
        <article className="blog-post">
            <h2>
                <Link to={`/blogposts/${blogpost.id}`}>{blogpost.titel}</Link>
            </h2>
            <p className="meta">
                {new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')}
            </p>
            <p>{preview}</p>
        </article>
    )
}

export default BlogpostCard