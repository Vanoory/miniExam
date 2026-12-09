import { Link, NavLink, Outlet, ScrollRestoration } from 'react-router'
import './MainLayout.css'

function MainLayout() {
  function getLinkClass({ isActive }) {
    return `navbar-item ${isActive ? 'is-active' : ''}`
  }

  return (
    <div className="app-layout">
      <nav className="navbar is-primary" aria-label="Головне меню">
        <div className="container">
          <div className="navbar-brand">
            <Link to="/" className="navbar-item has-text-weight-bold">
              Книга рецептів
            </Link>
          </div>

          <div className="navbar-menu is-active">
            <div className="navbar-start">
              <NavLink to="/" end className={getLinkClass}>
                Головна
              </NavLink>
              <NavLink to="/recipes" className={getLinkClass}>
                Рецепти
              </NavLink>
              <NavLink to="/about" className={getLinkClass}>
                Про проєкт
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      <main className="container py-5 page-content">
        <Outlet />
      </main>

      <ScrollRestoration />

      <footer className="footer py-5">
        <div className="content has-text-centered">
          <p>Книга рецептів</p>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
