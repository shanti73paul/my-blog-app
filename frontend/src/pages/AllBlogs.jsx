import React, { useEffect, useState } from 'react'
import axios from 'axios'
import BlogCard from '../components/BlogCard'
import { toast } from 'react-toastify'

const AllBlogs = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get('/api/blogs')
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
        toast.error("Failed to load blogs")
      } finally {
        setLoading(false)
      }
    }
    fetchBlogs()
  }, [])

  return (
    <div className="py-8 max-w-7xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-center bg-gray-50 p-8 rounded-3xl border border-gray-100">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">All Articles</h1>
          <p className="text-gray-600 text-lg">Browse our complete collection of insights and stories.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20">
          <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-20 text-gray-500 bg-gray-50 rounded-2xl border border-gray-100">
          No blogs found. Be the first to write one!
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

export default AllBlogs
