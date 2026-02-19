/**
 * Login Page - Netflix-inspired full-screen background, centered card
 * Email, password, Remember me, Login button, link to Sign Up
 */

import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/home'

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) {
      setError('Please enter email and password.')
      return
    }
    const success = login(email, password)
    if (success) {
      navigate(from, { replace: true })
    } else {
      setError('Invalid email or password.')
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-netflix-black overflow-hidden">
      {/* Full-screen background with dark overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://assets.nflxext.com/ffe/siteui/vlv3/9d115e3e-2d73-4b35-9c42-1c4d72a0d6e5/8a2c2c2c-2d73-4b35-9c42-1c4d72a0d6e5.jpg)`,
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Centered login card */}
      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-black/80 rounded-lg px-8 py-10 md:px-12 md:py-14 shadow-2xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Sign In</h1>
          <p className="text-gray-400 text-sm mb-6">Welcome back. Sign in to continue.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <p className="text-netflix-red text-sm bg-red-500/10 border border-red-500/30 rounded px-3 py-2">
                {error}
              </p>
            )}
            <div>
              <label htmlFor="login-email" className="sr-only">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full bg-netflix-black-light/90 text-white placeholder-gray-500 rounded px-4 py-3 text-sm border border-gray-600 focus:border-netflix-red focus:outline-none focus:ring-1 focus:ring-netflix-red transition"
              />
            </div>
            <div>
              <label htmlFor="login-password" className="sr-only">
                Password
              </label>
              <input
                id="login-password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full bg-netflix-black-light/90 text-white placeholder-gray-500 rounded px-4 py-3 text-sm border border-gray-600 focus:border-netflix-red focus:outline-none focus:ring-1 focus:ring-netflix-red transition"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                id="remember"
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-gray-600 bg-netflix-black-light text-netflix-red focus:ring-netflix-red"
              />
              <label htmlFor="remember" className="text-gray-400 text-sm">
                Remember me
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-netflix-red hover:bg-netflix-red-dark text-white font-semibold py-3 rounded transition duration-200"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-gray-400 text-sm text-center">
            New to Netflixs?{' '}
            <Link to="/signup" className="text-white hover:underline">
              Sign up now
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
