import { useNavigate } from 'react-router-dom'
import { Award, Users, FileText, ChevronRight } from 'lucide-react'
import TabHeader from '../components/TabHeader'

const Management = () => {
  const navigate = useNavigate()

  const menuItems = [
    {
      id: 'tieu-bieu',
      title: 'Danh sách tiêu biểu',
      description: 'Quản lý danh sách cá nhân tiêu biểu',
      icon: Award,
      color: 'from-blue-500 to-blue-600',
      path: '/management/tieu-bieu',
    },
    {
      id: 'tu-tuong',
      title: 'Công tác tư tưởng',
      description: 'Quản lý công tác tư tưởng hàng tháng',
      icon: Users,
      color: 'from-green-500 to-green-600',
      path: '/management/tu-tuong',
    },
  ]

  return (
    <div className="bg-gray-100 min-h-screen">
      <TabHeader title="Quản lý" />
      <div className="space-y-4 p-6">

        <div
          onClick={() => navigate('/management/tu-tuong')}
          className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full mr-4">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">Phân loại tư tưởng</h3>
              <p className="text-gray-500 text-sm">Đánh giá và phân loại tư tưởng</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        <div
          onClick={() => navigate('/management/tieu-bieu')}
          className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="bg-yellow-100 p-3 rounded-full mr-4">
              <Award className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">Đoàn viên tiêu biểu</h3>
              <p className="text-gray-500 text-sm">Danh sách Đoàn viên xuất sắc</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        <div
          className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition"
        >
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-full mr-4">
              <FileText className="w-6 h-6 text-purple-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-800">Tổng hợp kiến nghị Đoàn viên</h3>
              <p className="text-gray-500 text-sm">Xem và quản lý kiến nghị</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

    </div>
  )
}

export default Management

