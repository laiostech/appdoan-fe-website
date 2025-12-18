import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  Lock,
  Globe,
  Moon,
  Info,
  LogOut,
  ChevronRight,
} from 'lucide-react'

const Settings = () => {
  const { logout, user } = useAuth()
  const navigate = useNavigate()
  const [notifications, setNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const handleLogout = () => {
    if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
      logout()
      navigate('/login')
    }
  }

  const settingsSections = [
    {
      title: 'Tài khoản',
      items: [
        {
          icon: Lock,
          label: 'Đổi mật khẩu',
          description: 'Cập nhật mật khẩu của bạn',
          onClick: () => alert('Chức năng đang phát triển'),
        },
      ],
    },
    {
      title: 'Thông báo',
      items: [
        {
          icon: Bell,
          label: 'Nhận thông báo',
          description: 'Bật/tắt thông báo ứng dụng',
          isToggle: true,
          value: notifications,
          onChange: setNotifications,
        },
      ],
    },
    {
      title: 'Giao diện',
      items: [
        {
          icon: Moon,
          label: 'Chế độ tối',
          description: 'Thay đổi giao diện ứng dụng',
          isToggle: true,
          value: darkMode,
          onChange: setDarkMode,
        },
        {
          icon: Globe,
          label: 'Ngôn ngữ',
          description: 'Tiếng Việt',
          onClick: () => alert('Chức năng đang phát triển'),
        },
      ],
    },
    {
      title: 'Thông tin',
      items: [
        {
          icon: Info,
          label: 'Về ứng dụng',
          description: 'Phiên bản 1.0.0',
          onClick: () => alert('App Đoàn v1.0.0\nPhát triển bởi Laios Technology'),
        },
      ],
    },
  ]

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="sticky top-0 z-40 bg-white shadow-sm md:hidden">
        <div className="px-4 py-3 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">Cài đặt</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto p-4 space-y-4">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center space-x-4">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold"
              style={{ backgroundColor: '#2068A6' }}
            >
              {user?.full_name?.charAt(0) || user?.username.charAt(0)}
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800">{user?.full_name || user?.username}</h2>
              <p className="text-gray-600 text-sm">{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          {settingsSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold text-gray-500 uppercase px-4 pt-4 pb-2">
                {section.title}
              </h3>
              <div className="divide-y divide-gray-100">
                {section.items.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      onClick={item.onClick}
                      className={`flex items-center justify-between p-4 ${
                        item.onClick ? 'hover:bg-gray-50 cursor-pointer' : ''
                      } transition`}
                    >
                      <div className="flex items-center space-x-3 flex-1">
                        <Icon className="w-6 h-6" style={{ color: '#2068A6' }} />
                        <div className="flex-1">
                          <p className="font-medium text-gray-800 text-sm">{item.label}</p>
                          <p className="text-xs text-gray-500">{item.description}</p>
                        </div>
                      </div>

                      {item.isToggle ? (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            item.onChange?.(!item.value)
                          }}
                          className={`relative w-11 h-6 rounded-full transition ${
                            item.value ? 'bg-green-500' : 'bg-gray-300'
                          }`}
                        >
                          <div
                            className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                              item.value ? 'translate-x-5' : ''
                            }`}
                          />
                        </button>
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-200 text-red-600 py-4 rounded-xl font-medium hover:bg-red-50 transition shadow-sm"
        >
          <LogOut className="w-5 h-5" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>
  )
}

export default Settings

