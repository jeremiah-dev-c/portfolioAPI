import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'
import BlogpostsPage from './pages/BlogpostsPage.jsx'
import BlogpostDetailPage from './pages/BlogpostDetailPage.jsx'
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
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    )
}

export default App