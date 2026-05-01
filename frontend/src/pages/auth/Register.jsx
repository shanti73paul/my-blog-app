import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useAuthContext } from '../../context/AuthContext'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })
  const navigate = useNavigate()
  const { setAuthUser } = useAuthContext()

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if(formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!")
      return
    }
    try {
      await axios.post('/api/auth/signup', formData, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true
      })
      toast.success("Account created successfully! Please sign in.")
      navigate('/login')
    } catch (error) {
      toast.error(error.response?.data?.error || "Error signing up")
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center -mt-8 py-10">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
            DevBlog
          </Link>
          <h2 className="text-2xl font-bold text-gray-900 mt-6 pt-2">Create an account</h2>
          <p className="text-gray-500 mt-2 text-sm">Join the community of developers.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">Full Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary transition-all bg-gray-50/50 focus:bg-white"
              placeholder="Jane Doe"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">Email address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary transition-all bg-gray-50/50 focus:bg-white"
              placeholder="you@example.com"
              required
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">Password</label>
            <input 
              type="password" 
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary transition-all bg-gray-50/50 focus:bg-white"
              placeholder="••••••••"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-gray-700">Confirm Password</label>
            <input 
              type="password" 
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary transition-all bg-gray-50/50 focus:bg-white"
              placeholder="••••••••"
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary hover:bg-blue-600 text-white px-4 py-3.5 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 shadow-lg shadow-blue-500/30 mt-4"
          >
            Create account
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-primary hover:text-blue-700">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register
