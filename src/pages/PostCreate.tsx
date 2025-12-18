import { useState, useRef, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest, uploadImage } from '../services/api'
import { API_CONFIG } from '../config/api'
import { ArrowLeft, Image as ImageIcon, RotateCcw, Send, X } from 'lucide-react'

const PostCreate = () => {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    category: '',
    content: ''
  })

  const [images, setImages] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const categories = [
    { value: 'trang-chu', label: 'Trang chủ' },
    { value: 'tieu-diem', label: 'Tiêu điểm' },
    { value: 'guong-sang', label: 'Gương sáng' },
    { value: 'hoc-tap', label: 'Học tập' },
    { value: 'cong-nghe', label: 'Công nghệ' },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const newImages: File[] = []
    const newPreviews: string[] = []

    Array.from(files).forEach(file => {
      if (file.type.startsWith('image/')) {
        newImages.push(file)
        const reader = new FileReader()
        reader.onloadend = () => {
          newPreviews.push(reader.result as string)
          if (newPreviews.length === files.length) {
            setImages(prev => [...prev, ...newImages])
            setImagePreviews(prev => [...prev, ...newPreviews])
          }
        }
        reader.readAsDataURL(file)
      }
    })
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
    setImagePreviews(prev => prev.filter((_, i) => i !== index))
  }

  const handleReset = () => {
    if (confirm('Bạn có chắc muốn làm mới form?')) {
      setFormData({
        title: '',
        summary: '',
        category: '',
        content: ''
      })
      setImages([])
      setImagePreviews([])
      setError('')
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!formData.title.trim()) {
      setError('Vui lòng nhập tiêu đề bài viết')
      return
    }

    if (!formData.category) {
      setError('Vui lòng chọn danh mục')
      return
    }

    if (!formData.content.trim()) {
      setError('Vui lòng nhập nội dung bài viết')
      return
    }

    setLoading(true)

    try {
      // Upload images first if any
      const uploadedImageUrls: string[] = []

      for (const image of images) {
        try {
          const imageUrl = await uploadImage(image)
          uploadedImageUrls.push(imageUrl)
        } catch (err) {
          console.error('Error uploading image:', err)
        }
      }

      // Build content with images
      let contentBlocks: any[] = []

      // Add text content
      if (formData.content.trim()) {
        contentBlocks.push({
          type: 'text',
          content: formData.content
        })
      }

      // Add images
      uploadedImageUrls.forEach(url => {
        contentBlocks.push({
          type: 'image',
          url: url
        })
      })

      // Submit news post
      const newsData = {
        title: formData.title,
        summary: formData.summary || '',
        category: formData.category,
        content: JSON.stringify(contentBlocks)
      }

      await apiRequest(API_CONFIG.ENDPOINTS.NEWS, {
        method: 'POST',
        data: newsData
      })

      alert('Đăng bài thành công!')
      navigate('/news')
    } catch (err: any) {
      console.error('Error creating post:', err)
      setError(err.message || 'Đăng bài thất bại. Vui lòng thử lại.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Custom Sticky Header - Matching News.tsx */}
      <div className="bg-white sticky top-0 z-30 px-5 pt-12 pb-4 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)]">
        <div className="flex items-center space-x-4 mb-2">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Đăng bài</h1>
            <p className="text-xs text-gray-500 font-medium mt-1">Chia sẻ tin tức mới</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="px-4 py-6">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl mb-5 text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Tiêu đề */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <label className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Tiêu đề</label>
            </div>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Nhập tiêu đề bài viết..."
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white focus:border-gray-200 transition font-medium"
              required
            />
          </div>

          {/* Tóm tắt */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <label className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Tóm tắt</label>
            </div>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="Nhập tóm tắt ngắn gọn..."
              rows={3}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white focus:border-gray-200 transition resize-none font-medium"
            />
          </div>

          {/* Danh mục */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <label className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Danh mục</label>
            </div>
            <div className="relative">
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white focus:border-gray-200 transition appearance-none cursor-pointer font-medium"
                required
              >
                <option value="">Chọn danh mục...</option>
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
              </div>
            </div>
          </div>

          {/* Nội dung */}
          <div className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
            <div className="flex items-center space-x-3 mb-3">
              <label className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Nội dung</label>
            </div>
            <textarea
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Nhập nội dung bài viết..."
              rows={8}
              className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3.5 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white focus:border-gray-200 transition resize-none font-medium"
              required
            />
          </div>

          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100">
              <div className="flex items-center space-x-3 mb-3">
                <label className="font-semibold text-gray-800 text-sm uppercase tracking-wide">Ảnh đã chọn ({imagePreviews.length})</label>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative group rounded-xl overflow-hidden shadow-sm aspect-square">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-black/50 hover:bg-red-500 text-white p-1 rounded-full backdrop-blur-sm transition"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 bg-white border border-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl shadow-sm hover:shadow-md hover:border-gray-300 transition flex items-center justify-center space-x-2 active:scale-[0.98]"
            >
              <ImageIcon className="w-5 h-5 text-blue-500" />
              <span>Thêm ảnh</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex-1 bg-white border border-gray-200 text-gray-700 font-semibold py-3.5 rounded-xl shadow-sm hover:shadow-md hover:border-gray-300 transition flex items-center justify-center space-x-2 active:scale-[0.98]"
            >
              <RotateCcw className="w-5 h-5 text-gray-500" />
              <span>Làm mới</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_0_rgba(0,255,100,0.39)] hover:shadow-[0_6px_20px_rgba(0,255,100,0.23)] hover:scale-[1.01] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center space-x-2 active:scale-[0.98]"
          >
            <Send className="w-5 h-5" />
            <span>{loading ? 'Đang đăng...' : 'ĐĂNG BÀI'}</span>
          </button>
        </form>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageSelect}
          className="hidden"
        />
      </div>
    </div>
  )
}

export default PostCreate

