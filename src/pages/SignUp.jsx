/**
 * Sign Up Page - Name, Email, Password, Confirm Password
 * Validation and save to localStorage via AuthContext
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const MIN_PASSWORD_LENGTH = 6

export function SignUp() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    const next = {}
    if (!name.trim()) next.name = 'Name is required.'
    if (!email.trim()) next.email = 'Email is required.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email.'
    if (!password) next.password = 'Password is required.'
    else if (password.length < MIN_PASSWORD_LENGTH) next.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
    if (password !== confirmPassword) next.confirmPassword = 'Passwords do not match.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const success = signUp(name.trim(), email.trim(), password)
    if (success) {
      navigate('/home', { replace: true })
    } else {
      setErrors({ email: 'An account with this email already exists.' })
    }
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-netflix-black overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(https://assets.nflxext.com/ffe/siteui/vlv3/9d115e3e-2d73-4b35-9c42-1c4d72a0d6e5/8a2c2c2c-2d73-4b35-9c42-1c4d72a0d6e5.jpg)`,
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 w-full max-w-md mx-4">
        <div className="bg-black/80 rounded-lg px-8 py-10 md:px-12 md:py-14 shadow-2xl">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Sign Up</h1>
          <p className="text-gray-400 text-sm mb-6">Create an account to get started.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="signup-name" className="sr-only">Name</label>
              <input
                id="signup-name"
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                className="w-full bg-netflix-black-light/90 text-white placeholder-gray-500 rounded px-4 py-3 text-sm border border-gray-600 focus:border-netflix-red focus:outline-none focus:ring-1 focus:ring-netflix-red transition"
              />
              {errors.name && <p className="mt-1 text-netflix-red text-xs">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="signup-email" className="sr-only">Email</label>
              <input
                id="signup-email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full bg-netflix-black-light/90 text-white placeholder-gray-500 rounded px-4 py-3 text-sm border border-gray-600 focus:border-netflix-red focus:outline-none focus:ring-1 focus:ring-netflix-red transition"
              />
              {errors.email && <p className="mt-1 text-netflix-red text-xs">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="signup-password" className="sr-only">Password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="Password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className="w-full bg-netflix-black-light/90 text-white placeholder-gray-500 rounded px-4 py-3 text-sm border border-gray-600 focus:border-netflix-red focus:outline-none focus:ring-1 focus:ring-netflix-red transition"
              />
              {errors.password && <p className="mt-1 text-netflix-red text-xs">{errors.password}</p>}
            </div>
            <div>
              <label htmlFor="signup-confirm" className="sr-only">Confirm Password</label>
              <input
                id="signup-confirm"
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                className="w-full bg-netflix-black-light/90 text-white placeholder-gray-500 rounded px-4 py-3 text-sm border border-gray-600 focus:border-netflix-red focus:outline-none focus:ring-1 focus:ring-netflix-red transition"
              />
              {errors.confirmPassword && <p className="mt-1 text-netflix-red text-xs">{errors.confirmPassword}</p>}
            </div>
            <button
              type="submit"
              className="w-full bg-netflix-red hover:bg-netflix-red-dark text-white font-semibold py-3 rounded transition duration-200"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-6 text-gray-400 text-sm text-center">
            Already have an account?{' '}
            <Link to="/login" className="text-white hover:underline">
              Sign in
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
