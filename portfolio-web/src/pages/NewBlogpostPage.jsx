import { createBlogpost } from '../api/blogposts'
import BlogpostForm from '../components/BlogpostForm'

const initial = { titel: '', inhoud: '' }

const NewBlogpostPage = () => {
    return (
        <section className="detail">
            <h1>Nieuwe blogpost</h1>
            <BlogpostForm
                initial={initial}
                submitLabel="Blogpost toevoegen"
                onSubmit={createBlogpost}
                resetAfterSave
            />
        </section>
    )
}

export default NewBlogpostPage