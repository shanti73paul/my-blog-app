import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useAuthContext } from '../context/AuthContext'

const CreateBlog = () => {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    image: '',
    content: ''
  })
  const navigate = useNavigate()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await axios.post('/api/blogs', formData, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true
      })
      toast.success("Blog published successfully!")
      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.error || "Error publishing blog")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Write a New Story</h1>
        <p className="text-gray-500 mb-8">Share your knowledge and ideas with the community</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title and Category */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-2">
              <label htmlFor="title" className="block text-sm font-semibold text-gray-700">Blog Title</label>
              <input 
                type="text" 
                id="title" 
                name="title" 
                value={formData.title}
                onChange={handleChange}
                placeholder="E.g., Mastering Tailwind v4" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                required
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="category" className="block text-sm font-semibold text-gray-700">Category</label>
              <select 
                id="category" 
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white"
                required
              >
                <option value="" disabled>Select category...</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="DevOps">DevOps</option>
                <option value="Architecture">Architecture</option>
                <option value="Insights">Insights</option>
              </select>
            </div>
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <label htmlFor="image" className="block text-sm font-semibold text-gray-700">Cover Image URL</label>
            <input 
              type="url" 
              id="image" 
              name="image" 
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg" 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Content (Markdown) */}
          <div className="space-y-2">
            <label htmlFor="content" className="block text-sm font-semibold text-gray-700">Content (Markdown supported)</label>
            <textarea 
              id="content" 
              name="content" 
              rows={12}
              value={formData.content}
              onChange={handleChange}
              placeholder="Start writing your amazing story..." 
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-y font-mono text-sm"
              required
            ></textarea>
          </div>

          {/* Submit */}
          <div className="pt-4 flex justify-end gap-4">
            <button 
              type="button" 
              onClick={() => navigate(-1)}
              className="px-6 py-3 text-gray-600 font-medium hover:text-gray-900 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-primary hover:bg-blue-600 disabled:opacity-70 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-md shadow-blue-500/30 flex items-center justify-center"
            >
              {isSubmitting ? 'Publishing...' : 'Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateBlog
