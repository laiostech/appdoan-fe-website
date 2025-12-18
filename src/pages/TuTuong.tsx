import { useState, useEffect } from 'react'
import { apiRequest } from '../services/api'
import { API_CONFIG } from '../config/api'
import { NewsMonth } from '../types'
import { ArrowLeft, Calendar, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const TuTuong = () => {
  const navigate = useNavigate()
  const [months, setMonths] = useState<NewsMonth[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchMonths()
  }, [])

  const fetchMonths = async () => {
    setLoading(true)
    try {
      const data = await apiRequest<NewsMonth[]>(API_CONFIG.ENDPOINTS.NEWS_TU_TUONG_MONTHS)
      setMonths(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching months:', error)
      setMonths([])
    } finally {
      setLoading(false)
    }
  }

  const getMonthName = (month: string) => {
    const monthNames = [
      'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
      'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
    ]
    const monthNum = parseInt(month)
    return monthNames[monthNum - 1] || month
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate('/management')}
        className="flex items-center space-x-2 text-primary hover:text-blue-700 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Quay lại</span>
      </button>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Công tác tư tưởng</h1>
      </div>

      <div className="bg-blue-50 border-l-4 border-primary p-4 rounded-lg">
        <p className="text-gray-700">
          Quản lý và theo dõi công tác tư tưởng theo từng tháng. Chọn tháng để xem chi tiết.
        </p>
      </div>

      {/* Months List */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : months.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">Chưa có dữ liệu tư tưởng</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {months.map((month) => (
            <div
              key={month.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer p-6 group"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-800">
                    {getMonthName(month.month)}
                  </h3>
                  <p className="text-gray-600 text-sm">Năm {month.year}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition" />
              </div>

              <div className="text-sm text-gray-500">
                Tạo: {new Date(month.created_at).toLocaleDateString('vi-VN')}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TuTuong

