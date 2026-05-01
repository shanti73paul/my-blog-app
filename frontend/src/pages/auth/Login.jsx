import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useAuthContext } from '../../context/AuthContext'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const navigate = useNavigate()
  const { setAuthUser } = useAuthContext()

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('/api/auth/login', formData, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true
      })
      localStorage.setItem("devblog-user", JSON.stringify(res.data))
      setAuthUser(res.data)
      toast.success("Welcome back!")
    } catch (error) {
      toast.error(error.response?.data?.error || "Invalid credentials")
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center -mt-8">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border border-gray-100">
        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600">
            DevBlog
          </Link>
          <h2 className="text-2xl font-bold text-gray-900 mt-6 pt-2">Welcome back</h2>
          <p className="text-gray-500 mt-2 text-sm">Please enter your details to sign in.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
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
            <div className="flex justify-between items-center">
              <label className="block text-sm font-semibold text-gray-700">Password</label>
              <a href="#" className="text-xs font-semibold text-primary hover:text-blue-700">Forgot password?</a>
            </div>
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

          <button 
            type="submit" 
            className="w-full bg-gray-900 hover:bg-black text-white px-4 py-3.5 rounded-xl font-bold transition-all transform hover:-translate-y-0.5 shadow-lg mt-2"
          >
            Sign in
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="font-semibold text-primary hover:text-blue-700">
            Sign up now
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login
