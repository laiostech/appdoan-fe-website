import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiRequest } from '../services/api'
import { API_CONFIG } from '../config/api'
import { NewsItem } from '../types'
import { Newspaper } from 'lucide-react'
import headerBg from '../assets/images/header.jpg'

const News = () => {
  const navigate = useNavigate()
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  const categories = [
    { id: 'all', label: 'Trang chủ' },
    { id: 'tieu-diem', label: 'Tiêu điểm' },
    { id: 'guong-sang', label: 'Gương sáng' },
    { id: 'hoc-tap', label: 'Học tập' },
    { id: 'cong-nghe', label: 'Công nghệ' },
  ]

  useEffect(() => {
    fetchNews()
  }, [selectedCategory])

  const fetchNews = async () => {
    setLoading(true)
    try {
      const endpoint = selectedCategory === 'all'
        ? API_CONFIG.ENDPOINTS.NEWS
        : API_CONFIG.ENDPOINTS.NEWS_BY_CATEGORY(selectedCategory)

      const data = await apiRequest<NewsItem[]>(endpoint)
      setNews(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching news:', error)
      setNews([])
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return ''
      return date.toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    } catch {
      return ''
    }
  }

  const NewsSkeleton = () => (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 animate-pulse">
          <div className="h-40 bg-gray-200 rounded-xl mb-3 w-full"></div>
          <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header with Background Image */}
      <div
        className="relative bg-cover bg-center pt-12 pb-2 rounded-b-[30px] shadow-lg overflow-hidden"
        style={{ backgroundImage: `url(${headerBg})` }}
      >
        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="relative z-10">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-white tracking-wide drop-shadow-md">Bảng tin</h1>
          </div>

          {/* Categories / Tabs */}
          <div className="flex overflow-x-auto space-x-6 px-6 scrollbar-hide justify-start md:justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`relative pb-3 text-base font-medium whitespace-nowrap transition-all duration-300 ${selectedCategory === cat.id
                  ? 'text-white'
                  : 'text-white/70 hover:text-white'
                  }`}
              >
                {cat.label}
                {selectedCategory === cat.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-yellow-400 rounded-full shadow-sm"></span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="px-4 py-6 -mt-2">
        {loading ? (
          <NewsSkeleton />
        ) : news.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Newspaper className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-1">Chưa có tin tức</h3>
            <p className="text-gray-500 text-sm max-w-xs">
              Hiện tại chưa có tin tức nào trong mục này. Vui lòng quay lại sau.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {news.map((item) => (
              <div
                key={item.id}
                onClick={() => navigate(`/news/${item.id}`)}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden active:scale-[0.98] transition-transform duration-200"
              >
                {/* Only show image if exists and valid */}
                {item.image && (
                  <div className="w-full h-48 bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none'
                      }}
                    />
                  </div>
                )}

                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">
                    {item.content || item.summary}
                  </p>

                  <div className="flex items-center text-gray-400 text-xs">
                    {item.created_at && (
                      <>
                        {formatDate(item.created_at)}
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default News

