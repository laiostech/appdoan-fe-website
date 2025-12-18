import { useAuth } from '../contexts/AuthContext'
import { User, Settings, Info, LogOut, ChevronRight } from 'lucide-react'

const Profile = () => {
  const { user } = useAuth()

  if (!user) return null

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: 'url(/src/assets/images/profile.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden mt-6">
          <div className="p-8 text-center">
            <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center mb-4" style={{ border: '4px solid #2068A6' }}>
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.full_name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="w-12 h-12" style={{ color: '#2068A6' }} />
              )}
            </div>
            <h2 className="text-2xl font-bold mb-1" style={{ color: '#2068A6' }}>
              {user.full_name || user.username}
            </h2>
            <p className="text-gray-600">{user.role || 'Chức vụ'}</p>
          </div>

          <div className="space-y-3 p-6">
            <button 
              className="flex items-center justify-between w-full p-4 bg-white rounded-xl shadow-sm border border-gray-200 mb-3 hover:bg-gray-50 transition"
              onClick={() => alert('Thông tin chi tiết')}
            >
              <div className="flex items-center space-x-3">
                <User className="w-6 h-6" style={{ color: '#2068A6' }} />
                <span className="font-medium text-gray-800">Thông tin người dùng</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button 
              className="flex items-center justify-between w-full p-4 bg-white rounded-xl shadow-sm border border-gray-200 mb-3 hover:bg-gray-50 transition"
              onClick={() => alert('Cài đặt')}
            >
              <div className="flex items-center space-x-3">
                <Settings className="w-6 h-6" style={{ color: '#2068A6' }} />
                <span className="font-medium text-gray-800">Cài đặt</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button 
              className="flex items-center justify-between w-full p-4 bg-white rounded-xl shadow-sm border border-gray-200 mb-3 hover:bg-gray-50 transition"
              onClick={() => alert('App Đoàn v1.0.0')}
            >
              <div className="flex items-center space-x-3">
                <Info className="w-6 h-6" style={{ color: '#2068A6' }} />
                <span className="font-medium text-gray-800">Thông tin ứng dụng</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>

            <button 
              className="flex items-center justify-between w-full p-4 bg-white rounded-xl shadow-sm border border-gray-200 hover:bg-red-50 transition"
              onClick={() => {
                if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
                  window.location.href = '/login'
                }
              }}
            >
              <div className="flex items-center space-x-3">
                <LogOut className="w-6 h-6 text-red-600" />
                <span className="font-medium text-red-600">Đăng xuất</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile

