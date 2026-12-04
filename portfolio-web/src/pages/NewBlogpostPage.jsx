import { createBlogpost } from '../api/blogposts'
import EditorOnly from '../components/EditorOnly'
import BlogpostForm from '../components/BlogpostForm'

const initial = { titel: '', inhoud: '' }

const NewBlogpostPage = () => {
    return (
        <section className="detail">
            <h1>Nieuwe blogpost</h1>
            <EditorOnly>
                <BlogpostForm
                    initial={initial}
                    submitLabel="Blogpost toevoegen"
                    onSubmit={createBlogpost}
                    resetAfterSave
                />
            </EditorOnly>
        </section>
    )
}

export default NewBlogpostPage