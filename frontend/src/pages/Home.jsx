import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import BlogCard from '../components/BlogCard'
import { toast } from 'react-toastify'

const Home = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get('/api/blogs')
        // Transform backend fields to match frontend component if needed
        const formattedBlogs = res.data.map(blog => ({
          id: blog._id,
          title: blog.title,
          category: blog.category,
          date: new Date(blog.createdAt).toLocaleDateString(),
          readTime: "5 min read", // Assuming fixed or calculated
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
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gray-900 mt-6 shadow-2xl isolate">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&w=2000&auto=format&fit=crop" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
        </div>
        
        <div className="relative z-10 px-8 py-20 md:py-28 lg:px-16 flex flex-col justify-center items-start max-w-2xl">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-blue-300 text-sm font-semibold mb-4 border border-blue-500/30 backdrop-blur-md">
            Welcome to DevBlog
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Insights from the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Forefront</span> of Tech
          </h1>
          <p className="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
            Discover articles, tutorials, and stories from top developers. Level up your coding skills and stay updated with modern web trends.
          </p>
          <div className="flex gap-4">
            <Link to="/register" className="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-full font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/40">
              Start Reading
            </Link>
            <Link to="/create" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/20 px-6 py-3 rounded-full font-semibold transition-all">
              Write a Story
            </Link>
          </div>
        </div>
      </section>

      {/* Featured/Latest Blogs Section */}
      <section>
        <div className="flex justify-between items-end mb-8 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Latest Articles</h2>
            <p className="text-gray-500 mt-1">Updates on the freshest content</p>
          </div>
          <Link to="/blogs" className="text-primary font-semibold hover:text-blue-700 hidden sm:block">
            View all →
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-10">
            <div className="animate-spin h-10 w-10 border-4 border-primary border-t-transparent rounded-full mx-auto"></div>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-2xl border border-gray-100">
             No blogs found. Be the first to write one!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.slice(0, 3).map(blog => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </section>
      
      {/* Newsletter Section */}
      <section className="bg-blue-50 rounded-3xl p-8 md:p-12 border border-blue-100 flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
          <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">Subscribe to our newsletter</h2>
        <p className="text-gray-600 mb-8 max-w-md">
          Get the latest posts delivered right to your inbox. No spam, just high-quality frontend content.
        </p>
        <form className="flex w-full max-w-md gap-2" onSubmit={(e) => e.preventDefault()}>
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="flex-grow rounded-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
          <button type="submit" className="bg-gray-900 hover:bg-black text-white px-6 py-3 rounded-full font-semibold transition-colors">
            Subscribe
          </button>
        </form>
      </section>

    </div>
  )
}

export default Home
