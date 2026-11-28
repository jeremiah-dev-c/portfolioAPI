import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import BlogpostsPage from './pages/BlogpostsPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/blogposts" element={<BlogpostsPage />} />
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    )
}

export default App