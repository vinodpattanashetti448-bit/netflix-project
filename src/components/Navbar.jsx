/**
 * Navbar - Netflix-style header: logo, search, profile dropdown with logout
 */

import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Navbar({ searchTerm, onSearchChange, onSearchSubmit }) {
  const { user, logout } = useAuth()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setDropdownOpen(false)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    onSearchSubmit?.()
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between gap-4 px-4 md:px-8 py-3 transition-all duration-300 ${
        isScrolled ? 'bg-netflix-black/95 backdrop-blur' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      {/* Logo */}
      <Link to="/home" className="flex-shrink-0">
        <span className="text-2xl md:text-3xl font-bold text-netflix-red tracking-tight">NETFLIXS</span>
      </Link>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-4">
        <input
          type="search"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-netflix-black-light/80 text-white placeholder-gray-500 rounded px-4 py-2 text-sm border border-gray-700 focus:border-netflix-red focus:outline-none focus:ring-1 focus:ring-netflix-red transition"
        />
      </form>

      {/* Profile dropdown */}
      <div className="relative flex-shrink-0" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setDropdownOpen((o) => !o)}
          className="flex items-center gap-2 rounded overflow-hidden border-2 border-transparent hover:border-gray-500 transition"
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
        >
          <div className="w-8 h-8 rounded bg-netflix-red flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
        </button>
        {dropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 py-2 bg-netflix-black-light border border-gray-700 rounded-lg shadow-xl animate-fade-in">
            <p className="px-4 py-2 text-gray-400 text-sm truncate" title={user?.email}>
              {user?.email}
            </p>
            <p className="px-4 py-1 text-white font-medium text-sm truncate">{user?.name}</p>
            <hr className="border-gray-700 my-2" />
            <button
              type="button"
              onClick={() => {
                setDropdownOpen(false)
                logout()
              }}
              className="w-full text-left px-4 py-2 text-sm text-white hover:bg-white/10 transition"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
