import { Link, Outlet } from 'react-router-dom'
import AuthMenu from './AuthMenu'

const Layout = () => {
    return (
        <>
            <header>
                <nav>
                    <ul>
                        <li><Link to="/">Whoami</Link></li>
                        <li><Link to="/projects">Projecten</Link></li>
                        <li><Link to="/blogposts">Blog</Link></li>
                        <AuthMenu />
                    </ul>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <p>© 2026 Jeremiah Okyere · versie 2</p>
            </footer>
        </>
    )
}

export default Layout