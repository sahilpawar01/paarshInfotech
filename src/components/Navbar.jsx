import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import './Navbar.css'

export default function Navbar() {
  const { searchQuery, setSearchQuery, unreadCount, logout } = useApp()
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">C</span>
          <span className="logo-text">ConnectHub</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className={isActive('/') ? 'nav-link active' : 'nav-link'}>
            Home
          </Link>
          <Link to="/profile" className={isActive('/profile') ? 'nav-link active' : 'nav-link'}>
            Profile
          </Link>
          <Link to="/friends" className={isActive('/friends') ? 'nav-link active' : 'nav-link'}>
            Friends
          </Link>
          <Link to="/messages" className={isActive('/messages') ? 'nav-link active' : 'nav-link'}>
            Messages
          </Link>
          <Link to="/notifications" className={isActive('/notifications') ? 'nav-link active' : 'nav-link'}>
            Notifications
            {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
          </Link>
        </div>

        <div className="navbar-search">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search users, posts, groups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button type="button" className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  )
}
