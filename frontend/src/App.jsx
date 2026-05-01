import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

import Layout from './components/Layout'
import Home from './pages/Home'
import AllBlogs from './pages/AllBlogs'
import MyBlogs from './pages/MyBlogs'
import BlogDetails from './pages/BlogDetails'
import CreateBlog from './pages/CreateBlog'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import { useAuthContext } from './context/AuthContext'

const App = () => {
  const { authUser } = useAuthContext()

  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blogs" element={<AllBlogs />} />
          <Route path="my-blogs" element={authUser ? <MyBlogs /> : <Navigate to="/login" />} />
          <Route path="blog/:id" element={<BlogDetails />} />
          <Route path="create" element={authUser ? <CreateBlog /> : <Navigate to="/login" />} />
          <Route path="login" element={authUser ? <Navigate to="/" /> : <Login />} />
          <Route path="register" element={authUser ? <Navigate to="/" /> : <Register />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App