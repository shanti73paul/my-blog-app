import React, { useEffect, useState } from 'react'
import axios from 'axios'
import BlogCard from '../components/BlogCard'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

const MyBlogs = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const res = await axios.get('/api/blogs/my-blogs', {
            withCredentials: true // Extremely important to pass JWT cookie
        })
        const formattedBlogs = res.data.map(blog => ({
          id: blog._id,
          title: blog.title,
          category: blog.category,
          date: new Date(blog.createdAt).toLocaleDateString(),
          readTime: "5 min read",
          author: blog.author.name,
          image: blog.image,
          excerpt: blog.content.substring(0, 150) + '...'
        }))
        setBlogs(formattedBlogs)
      } catch (error) {
        toast.error("Failed to load your blog history")
      } finally {
        setLoading(false)
      }
    }
    fetchMyBlogs()
  }, [])

  return (
    <div className="py-8 max-w-7xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-center bg-blue-50 p-8 rounded-3xl border border-blue-100">
        <div>
          <h1 className="text-4xl font-extrabold text-blue-900 mb-2">My Dashboard </h1>
          <p className="text-blue-700 text-lg">Manage your history and review what you've published.</p>
        </div>
        <Link to="/create" className="mt-4 md:mt-0 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-md shadow-blue-500/30">
            Write New Story
        </Link>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2">Your Published Articles</h2>

      {loading ? (
        <div className="text-center py-20">
          <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-2xl border border-gray-100">
          You haven't published any blogs yet!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  )
}

export default MyBlogs
