import { Link } from 'react-router-dom'
import { Menu, X, Search, MessageSquare, User, LogOut } from 'lucide-react'
import { useState } from 'react'
import '../styles/Header.css'

function Header({ isLoggedIn, setIsLoggedIn, currentUser }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleLogout = () => {
    setIsLoggedIn(false)
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <span className="logo-icon">⚙️</span>
          Connect
        </Link>

        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search professionals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/providers" className="nav-link">Find Professionals</Link>
          {isLoggedIn && (
            <>
              <Link to="/messaging" className="nav-link">
                <MessageSquare size={18} />
                Messages
              </Link>
              <Link to="/profile" className="nav-link">
                <User size={18} />
                {currentUser?.name || 'Profile'}
              </Link>
              <button onClick={handleLogout} className="nav-link logout-btn">
                <LogOut size={18} />
                Logout
              </button>
            </>
          )}
          {!isLoggedIn && (
            <>
              <Link to="/profile" className="nav-link login-link">Login</Link>
              <Link to="/profile" className="nav-link signup-link">Sign Up</Link>
            </>
          )}
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}

export default Header
