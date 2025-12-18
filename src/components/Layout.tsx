import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { Home, PlusSquare, Users, MessageCircle, User, LogOut } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const Layout = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = [
    { path: '/news', icon: Home, label: 'Bảng tin' },
    { path: '/post-create', icon: PlusSquare, label: 'Đăng bài' },
    { path: '/ai', icon: MessageCircle, label: 'CTV AI' },
    { path: '/management', icon: Users, label: 'Quản lý' },
    { path: '/profile', icon: User, label: 'Cá nhân' },
  ]

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/')
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header - Desktop only */}
      <header className="hidden md:block text-white shadow-lg sticky top-0 z-50" style={{ backgroundColor: '#2068A6' }}>
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h1 className="text-lg font-bold">App Đoàn</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <User className="w-5 h-5" style={{ color: '#2068A6' }} />
              </div>
              <span className="text-sm font-medium">{user?.full_name || user?.username}</span>
            </div>
            
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-blue-800 rounded-lg transition"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
        <div className="container mx-auto max-w-2xl md:max-w-4xl">
          <Outlet />
        </div>
      </main>

      {/* Bottom Navigation - Mobile */}
      <nav className="md:hidden bg-white border-t border-gray-200 fixed bottom-0 left-0 right-0 z-50 shadow-lg">
        <div className="flex justify-around items-center h-[70px] px-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center justify-center flex-1 transition-all duration-200"
                style={{ color: active ? '#2068A6' : '#9CA3AF' }}
              >
                <div className={`p-2 rounded-xl transition-all duration-200 ${active ? 'bg-blue-50' : ''}`}>
                  <Icon className={`transition-transform duration-200 ${active ? 'w-7 h-7 scale-110' : 'w-6 h-6'}`} strokeWidth={active ? 2.5 : 2} />
                </div>
                <span className={`text-[10px] font-medium mt-0.5 ${active ? 'font-bold' : ''}`}>{item.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

    </div>
  )
}

export default Layout

