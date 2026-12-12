import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import BlogpostsPage from './pages/BlogpostsPage.jsx'
import BlogpostDetailPage from './pages/BlogpostDetailPage.jsx'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import NewProjectPage from './pages/NewProjectPage'
import EditProjectPage from './pages/EditProjectPage'
import NewBlogpostPage from './pages/NewBlogpostPage'
import EditBlogpostPage from './pages/EditBlogpostPage'
import RequireEditor from './components/RequireEditor'
import NotFoundPage from './pages/NotFoundPage.jsx'

const App = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:id" element={<ProjectDetailPage />} />
                <Route path="/blogposts" element={<BlogpostsPage />} />
                <Route path="/blogposts/:id" element={<BlogpostDetailPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route element={<RequireEditor />}>
                    <Route path="/projects/new" element={<NewProjectPage />} />
                    <Route path="/projects/:id/edit" element={<EditProjectPage />} />
                    <Route path="/blogposts/new" element={<NewBlogpostPage />} />
                    <Route path="/blogposts/:id/edit" element={<EditBlogpostPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    )
}

export default App