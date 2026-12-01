import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import BlogpostsPage from './pages/BlogpostsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import ProjectDetailPage from './pages/ProjectDetailPage.jsx'

const App = () => {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/blogposts" element={<BlogpostsPage />} />
                <Route path="*" element={<NotFoundPage />} />
                <Route path="/projects/:id" element={<ProjectDetailPage />} />
            </Route>
        </Routes>
    )
}

export default App