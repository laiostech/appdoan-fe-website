import { useState, useEffect } from 'react'
import { apiRequest } from '../services/api'
import { API_CONFIG } from '../config/api'
import { QuanNhan } from '../types'
import { ArrowLeft, Award, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const TieuBieu = () => {
  const navigate = useNavigate()
  const [quanNhans, setQuanNhans] = useState<QuanNhan[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchQuanNhans()
  }, [])

  const fetchQuanNhans = async () => {
    setLoading(true)
    try {
      const data = await apiRequest<QuanNhan[]>(API_CONFIG.ENDPOINTS.DANH_SACH_QUAN_NHAN)
      setQuanNhans(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Error fetching quan nhans:', error)
      setQuanNhans([])
    } finally {
      setLoading(false)
    }
  }

  const filteredQuanNhans = quanNhans.filter((qn) =>
    qn.ho_ten.toLowerCase().includes(searchQuery.toLowerCase()) ||
    qn.don_vi.toLowerCase().includes(searchQuery.toLowerCase()) ||
    qn.chuc_vu.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
        <h1 className="text-3xl font-bold text-gray-800">Danh sách tiêu biểu</h1>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm kiếm quân nhân..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:outline-none transition"
        />
      </div>

      {/* List */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      ) : filteredQuanNhans.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">Không tìm thấy quân nhân nào</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredQuanNhans.map((qn) => (
            <div
              key={qn.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-5"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg text-gray-800">{qn.ho_ten}</h3>
                  <p className="text-primary text-sm font-medium">{qn.chuc_vu}</p>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="bg-gray-50 rounded-lg px-3 py-2">
                  <p>
                    <span className="font-medium">Đơn vị:</span> {qn.don_vi}
                  </p>
                </div>
                {qn.xep_loai && (
                  <div className="bg-green-50 rounded-lg px-3 py-2">
                    <p>
                      <span className="font-medium">Xếp loại:</span> {qn.xep_loai}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TieuBieu

