import { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import './MainLayout.css'

function MainLayout(){
    const[menuOpen, setMenuOpen] = useState(false)

    const navClass = ({ isActive }) =>
        isActive ? 'navbar-item is-active' : 'navbar-item'

    return(
        <>
            <nav className="navbar is-primary" aria-label="Main menu">
                <div className="container">
                    <div className="navbar-brand">
                        <button
                            className={menuOpen ? 'navbar-burger is-active' : 'navbar-burger'}
                            type='button'
                            aria-label='Меню'
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                        </button>
                        <div className={menuOpen ? 'navbar-menu is-active' : 'navbar-menu'}>
                            <div className="navbar-start" onClick={() => setMenuOpen(false)}>
                                <NavLink to="/" end className={navClass}>Main</NavLink>
                                <NavLink to="/recipes" className={navClass}>Recipes</NavLink>
                                <NavLink to="/about" end className={navClass}>About</NavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="section page-content">
                <div className="container">
                    {/* Сюди React Router підставляє сторінку поточного маршруту */}
                    <Outlet />
                </div>
            </main>

            <footer className="footer py-5">
                <p className="has-text-centered is-size-7">
                    React Router · Vite · Bulma · дані з DummyJSON
                </p>
            </footer>
        </>
    )
}

export default MainLayout;