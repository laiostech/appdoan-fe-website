import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Layout from './components/Layout'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import PostCreate from './pages/PostCreate'
import Management from './pages/Management'
import TieuBieu from './pages/TieuBieu'
import TuTuong from './pages/TuTuong'
import AIChat from './pages/AIChat'
import Profile from './pages/Profile'
import Settings from './pages/Settings'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route path="/" element={<Navigate to="/news" replace />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/post-create" element={<PostCreate />} />
            <Route path="/management" element={<Management />} />
            <Route path="/management/tieu-bieu" element={<TieuBieu />} />
            <Route path="/management/tu-tuong" element={<TuTuong />} />
            <Route path="/ai" element={<AIChat />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App

