import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const location = useLocation()
  const isPlanTrip = location.pathname === '/plan-trip'

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand">
          <div className="brand-mark">TI</div>
          <div className="brand-text">
            <span className="brand-title">Traveling Information</span>
            <span className="brand-subtitle">&amp; Tourism</span>
          </div>
        </Link>

        <nav className="nav">
          <a href="/#home">Home</a>
          <a href="/#services">Services</a>
          <a href="/#destinations">Destinations</a>
          <a href="/#about">About</a>
          <a href="/#contact">Contact</a>
        </nav>

        
        {!isPlanTrip && (
          <Link to="/Login" className="btn-primary header-cta">
            Login
            <span>➜</span>
          </Link>
        )}

        
      </div>
    </header>
  )
}

export default Header

