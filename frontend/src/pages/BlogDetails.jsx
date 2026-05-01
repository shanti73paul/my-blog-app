import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const BlogDetails = () => {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`/api/blogs/${id}`)
        setBlog({
          id: res.data._id,
          title: res.data.title,
          category: res.data.category,
          date: new Date(res.data.createdAt).toLocaleDateString(),
          readTime: "5 min read",
          author: res.data.author.name,
          image: res.data.image,
          content: res.data.content
        })
      } catch (error) {
        toast.error("Failed to load blog details")
      } finally {
        setLoading(false)
      }
    }
    fetchBlog()
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[50vh]">
        <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    )
  }

  if (!blog) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-900">Blog not found</h2>
        <Link to="/" className="text-primary hover:underline mt-4 inline-block">Return to Home</Link>
      </div>
    )
  }

  return (
    <article className="max-w-4xl mx-auto py-8">
      {/* Header */}
      <header className="mb-10 text-center">
        <div className="mb-4">
          <span className="bg-blue-50 text-primary text-sm font-semibold px-4 py-1.5 rounded-full">
            {blog.category}
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          {blog.title}
        </h1>
        <div className="flex items-center justify-center text-gray-500 space-x-6 text-sm sm:text-base">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-xs mr-2">
              {blog.author.charAt(0)}
            </div>
            <span className="font-medium text-gray-900">{blog.author}</span>
          </div>
          <span>•</span>
          <span>{blog.date}</span>
          <span>•</span>
          <span>{blog.readTime}</span>
        </div>
      </header>

      {/* Featured Image */}
      <div className="rounded-3xl overflow-hidden shadow-xl mb-12 relative h-64 md:h-96 bg-gray-100">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="prose prose-lg prose-blue mx-auto text-gray-700 whitespace-pre-wrap">
        {blog.content}
      </div>

      {/* Footer Tags & Share */}
      <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex gap-2">
          {['React', 'Frontend', 'Tutorial'].map(tag => (
            <span key={tag} className="bg-gray-100 text-gray-600 text-sm px-3 py-1 rounded-full cursor-pointer hover:bg-gray-200 transition-colors">
              #{tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-500 font-medium text-sm">Share:</span>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors">
            X
          </button>
          <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-800 transition-colors">
            in
          </button>
        </div>
      </div>
    </article>
  )
}

export default BlogDetails
