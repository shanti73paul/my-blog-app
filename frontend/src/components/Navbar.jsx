import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuthContext } from '../context/AuthContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { authUser, setAuthUser } = useAuthContext()

  const isActive = (path) => {
    return location.pathname === path ? "text-primary font-semibold" : "text-gray-600 hover:text-primary transition-colors"
  }

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout', {}, { withCredentials: true })
      localStorage.removeItem("devblog-user")
      setAuthUser(null)
      toast.success("Logged out successfully")
      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.error || "Error logging out")
    }
  }

  return (
    <nav className="fixed w-full z-50 glass-card bg-white/80 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
              DevBlog
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden sm:flex sm:space-x-8 sm:items-center">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/blogs" className={isActive('/blogs')}>All Blogs</Link>
            {authUser && (
              <>
                <Link to="/my-blogs" className={isActive('/my-blogs')}>Dashboard</Link>
                <Link to="/create" className={isActive('/create')}>Write</Link>
              </>
            )}
            
            <div className="flex items-center space-x-4 border-l border-gray-300 pl-4">
              {!authUser ? (
                <>
                  <Link to="/login" className="text-gray-600 hover:text-primary font-medium transition-colors">
                    Log in
                  </Link>
                  <Link 
                    to="/register" 
                    className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-md shadow-blue-500/30"
                  >
                    Sign up
                  </Link>
                </>
              ) : (
                <>
                  <span className="text-sm font-semibold text-gray-700">Hey, {authUser.name.split(" ")[0]}</span>
                  <button 
                    onClick={handleLogout}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full font-medium transition-all"
                  >
                    Log out
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="sm:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden bg-white border-b border-gray-200 absolute w-full animate-fade-in shadow-xl">
          <div className="pt-2 pb-4 space-y-1">
            <Link 
              to="/" 
              className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${location.pathname === '/' ? 'bg-blue-50 border-primary text-primary' : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'}`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/blogs" 
              className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${location.pathname === '/blogs' ? 'bg-blue-50 border-primary text-primary' : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'}`}
              onClick={() => setIsOpen(false)}
            >
              All Blogs
            </Link>
            {authUser && (
              <>
                <Link 
                  to="/my-blogs" 
                  className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${location.pathname === '/my-blogs' ? 'bg-blue-50 border-primary text-primary' : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'}`}
                  onClick={() => setIsOpen(false)}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/create" 
                  className={`block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${location.pathname === '/create' ? 'bg-blue-50 border-primary text-primary' : 'border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700'}`}
                  onClick={() => setIsOpen(false)}
                >
                  Write
                </Link>
              </>
            )}
            <div className="border-t border-gray-200 pt-4 pb-1">
              {!authUser ? (
                <>
                  <Link to="/login" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-700" onClick={() => setIsOpen(false)}>
                    Log in
                  </Link>
                  <Link to="/register" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-primary hover:bg-blue-50" onClick={() => setIsOpen(false)}>
                    Sign up
                  </Link>
                </>
              ) : (
                <button onClick={() => { handleLogout(); setIsOpen(false) }} className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-red-500 hover:bg-red-50">
                  Log out
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
