import { useState, FormEvent } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { Eye, EyeOff, Globe } from 'lucide-react'
import bgImage from '../../assets/images/bg.png'

const Login = () => {
  const navigate = useNavigate()
  const { login, user } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  if (user) {
    navigate('/news')
    return null
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login({ username: email, password })
      navigate('/news')
    } catch (err: any) {
      setError(err.message || 'Đăng nhập thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-start pt-48 p-4 relative overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >


      {/* Login Card */}
      <div className="w-full max-w-[300px] bg-white/70 backdrop-blur-xl rounded-[25px] p-4 shadow-2xl border border-white/40 z-10">
        <h2 className="text-xl font-bold text-gray-800 text-center mb-4">Đăng nhập</h2>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-100 px-3 py-2 rounded-lg mb-3 text-xs text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-gray-700 text-xs font-medium mb-1 ml-1">
              Email hoặc số điện thoại
            </label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/80 border-none outline-none text-gray-800 placeholder-gray-500 text-sm font-medium py-2.5 px-4 rounded-xl focus:ring-2 focus:ring-primary/50 transition duration-200"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 text-xs font-medium mb-1 ml-1">
              Mật khẩu
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/80 border-none outline-none text-gray-800 placeholder-gray-500 text-sm font-medium py-2.5 px-4 rounded-xl focus:ring-2 focus:ring-primary/50 transition duration-200 pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                <span className="sr-only">{showPassword ? 'Ẩn' : 'Hiện'} mật khẩu</span>
              </button>
            </div>

            {/* Remember me & Forgot Password */}
            <div className="flex items-center justify-between mt-2 text-xs">
              <label className="flex items-center space-x-2 text-gray-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span>Nhớ mật khẩu</span>
              </label>
              <button type="button" className="text-primary font-medium hover:text-blue-700 transition">
                Quên mật khẩu?
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-[#2c7bb6] to-[#2068A6] hover:from-[#328bd1] hover:to-[#257bc4] text-white font-bold py-2.5 rounded-xl shadow-lg transform active:scale-[0.98] transition-all duration-200 uppercase tracking-wide mt-1 text-sm"
          >
            {loading ? 'Đang xử lý...' : 'ĐĂNG NHẬP'}
          </button>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300/50"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase">
              <span className="bg-transparent text-gray-500 px-2 font-medium">hoặc</span>
            </div>
          </div>

          <button
            type="button"
            className="w-full bg-white text-gray-700 font-semibold py-2.5 rounded-xl shadow-md hover:bg-gray-50 transition duration-200 flex items-center justify-center space-x-2 text-sm"
          >
            <Globe size={18} className="text-primary" />
            <span>Đăng nhập với Google</span>
          </button>

          <div className="text-center mt-4 text-xs text-gray-600 font-medium">
            Bạn chưa có tài khoản?{' '}
            <Link to="/register" className="text-secondary font-bold hover:text-green-700 transition">
              Đăng ký ngay
            </Link>
          </div>
        </form>
      </div>

      {/* Footer / Copyright if needed */}
      <div className="mt-8 text-white/50 text-xs">
        &copy; 2025 AppDoan Theme
      </div>
    </div>
  )
}

export default Login
