import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { apiRequest } from '../services/api'
import { API_CONFIG } from '../config/api'
import { NewsItem } from '../types'
import { ArrowLeft, Calendar, User, Share2 } from 'lucide-react'

interface ContentBlock {
  type: 'text' | 'image'
  content?: string
  url?: string
  caption?: string
}

const NewsDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [news, setNews] = useState<NewsItem | null>(null)
  const [loading, setLoading] = useState(true)
  const [contentBlocks, setContentBlocks] = useState<ContentBlock[]>([])

  useEffect(() => {
    if (id) {
      fetchNewsDetail()
    }
  }, [id])

  const fetchNewsDetail = async () => {
    setLoading(true)
    try {
      const data = await apiRequest<NewsItem>(API_CONFIG.ENDPOINTS.NEWS_BY_ID(id!))
      setNews(data)
      
      // Parse content blocks
      try {
        const blocks = JSON.parse(data.content) as ContentBlock[]
        // Fix image URLs to use current BASE_URL
        const fixedBlocks = blocks.map(block => {
          if (block.type === 'image' && block.url) {
            // Replace old base URL with current one
            const url = block.url.replace(/http:\/\/[^\/]+/, API_CONFIG.BASE_URL)
            return { ...block, url }
          }
          return block
        })
        setContentBlocks(fixedBlocks)
      } catch (e) {
        console.error('Error parsing content:', e)
        // Fallback to treating content as plain text
        setContentBlocks([{ type: 'text', content: data.content }])
      }
    } catch (error) {
      console.error('Error fetching news detail:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: news?.title,
        text: news?.content.substring(0, 100),
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Đã sao chép link vào clipboard')
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!news) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-lg">Không tìm thấy tin tức</p>
        <button
          onClick={() => navigate('/news')}
          className="mt-4 text-primary hover:underline"
        >
          Quay lại danh sách
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate('/news')}
        className="flex items-center space-x-2 text-primary hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Quay lại</span>
      </button>

      <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {news.image && (
          <div className="relative h-64 md:h-96">
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-full object-cover"
            />
            {news.category && (
              <div className="absolute top-6 left-6 bg-primary text-white px-4 py-2 rounded-full font-medium">
                {news.category}
              </div>
            )}
          </div>
        )}

        <div className="p-6 md:p-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            {news.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-6 pb-6 border-b border-gray-200">
            {news.author && (
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>{news.author}</span>
              </div>
            )}
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{formatDate(news.created_at)}</span>
            </div>
            <button
              onClick={handleShare}
              className="ml-auto flex items-center space-x-2 text-primary hover:text-blue-700"
            >
              <Share2 className="w-5 h-5" />
              <span>Chia sẻ</span>
            </button>
          </div>

          <div className="prose prose-lg max-w-none">
            {contentBlocks.map((block, index) => {
              if (block.type === 'text' && block.content?.trim()) {
                return (
                  <p
                    key={index}
                    className="text-gray-700 leading-relaxed mb-4 text-justify"
                  >
                    {block.content}
                  </p>
                )
              } else if (block.type === 'image' && block.url) {
                return (
                  <div key={index} className="my-6">
                    <img
                      src={block.url}
                      alt={block.caption || `Image ${index + 1}`}
                      className="w-full rounded-lg shadow-md"
                    />
                    {block.caption && (
                      <p className="text-sm text-gray-500 text-center mt-2 italic">
                        {block.caption}
                      </p>
                    )}
                  </div>
                )
              }
              return null
            })}
          </div>
        </div>
      </article>
    </div>
  )
}

export default NewsDetail

