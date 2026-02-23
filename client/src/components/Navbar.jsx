import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <div className="navbar-logo-icon">
                        <img src="/logo.svg" alt="Disnaker Digitalent Logo" />
                    </div>
                    <span>Disnaker Digitalent</span>
                </Link>

                <ul className="navbar-menu">
                    <li><a href="#home" className="navbar-link">Home</a></li>
                    <li><a href="#services" className="navbar-link">Pelatihan</a></li>
                    <li><a href="#jobs" className="navbar-link">Panduan</a></li>
                    <li><a href="#contact" className="navbar-link">Kontak</a></li>
                </ul>

                <div className="navbar-auth">
                    <Link to="/login" className="navbar-login">Masuk</Link>
                    <Link to="/register" className="navbar-cta">Daftar Akun</Link>
                </div>

                <button className="navbar-toggle" aria-label="Toggle menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    )
}

export default Navbar

