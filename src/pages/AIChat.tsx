import { useState, useRef, useEffect } from 'react'
import { apiRequest } from '../services/api'
import { API_CONFIG } from '../config/api'
import { ChatMessage } from '../types'
import { Send, Bot, User as UserIcon, Sparkles, MoreVertical } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const AIChat = () => {
  const { user } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: 'Xin chào! Tôi là trợ lý AI của App Đoàn. Tôi có thể giúp gì cho bạn?',
      timestamp: new Date().toISOString(),
    },
  ])
  const [inputMessage, setInputMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth',
      })
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!inputMessage.trim()) return

    const userMessage: ChatMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage('')
    setLoading(true)

    try {
      const response = await apiRequest<{ response: string }>(
        API_CONFIG.ENDPOINTS.AI_CHAT,
        {
          method: 'POST',
          data: { message: inputMessage },
        }
      )

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.response || 'Xin lỗi, tôi không thể trả lời câu hỏi này.',
        timestamp: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error sending message:', error)
      const errorMessage: ChatMessage = {
        role: 'assistant',
        content: 'Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau.',
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-[100dvh] flex flex-col bg-[#F0F2F5] pb-[80px] relative">
      {/* Header */}
      <div className="bg-white px-5 pt-12 pb-4 shadow-sm border-b border-gray-100 flex justify-between items-center z-30 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="bg-gradient-to-tr from-blue-500 to-cyan-400 p-2 rounded-xl shadow-lg shadow-blue-500/30">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">CTV AI</h1>
            <div className="flex items-center space-x-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <p className="text-xs font-medium text-green-600">Luôn sẵn sàng</p>
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600 transition p-2 rounded-full hover:bg-gray-50">
          <MoreVertical size={20} />
        </button>
      </div>

      {/* Messages Area */}
      <div
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex items-end space-x-2 ${message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
          >
            {/* Avatar */}
            <div
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${message.role === 'user'
                ? 'bg-gray-200 hidden' // Hide user avatar to look cleaner like modern apps
                : 'bg-white border border-gray-100'
                }`}
            >
              {message.role === 'user' ? (
                <UserIcon className="w-4 h-4 text-gray-500" />
              ) : (
                <Sparkles className="w-4 h-4 text-blue-500" />
              )}
            </div>

            <div
              className={`flex flex-col max-w-[75%] ${message.role === 'user' ? 'items-end' : 'items-start'
                }`}
            >
              <div
                className={`rounded-2xl px-5 py-3 shadow-sm text-[15px] leading-relaxed relative ${message.role === 'user'
                  ? 'bg-gradient-to-r from-[#2c7bb6] to-[#2068A6] text-white rounded-br-sm'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-sm'
                  }`}
              >
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
              </div>
              {message.timestamp && (
                <p className={`text-[10px] text-gray-400 mt-1.5 px-1 font-medium ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                  {new Date(message.timestamp).toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-end space-x-2">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4 text-blue-500" />
            </div>
            <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 border border-gray-100 shadow-sm">
              <div className="flex space-x-1.5 items-center h-5">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="bg-white px-4 py-3 border-t border-gray-100 z-20 flex-shrink-0 md:rounded-b-2xl">
        <div className="flex items-end space-x-2">
          <div className="flex-1 bg-gray-100 rounded-[24px] px-5 py-3 transition-all focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-100 focus-within:shadow-sm">
            <textarea
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Nhập tin nhắn..."
              rows={1}
              className="w-full bg-transparent border-none focus:outline-none resize-none text-gray-800 placeholder-gray-500 max-h-24 text-base"
              disabled={loading}
              style={{ minHeight: '24px' }}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={loading || !inputMessage.trim()}
            className="p-3.5 rounded-full shadow-lg shadow-blue-500/30 transform active:scale-90 transition-all duration-200 flex-shrink-0 disabled:opacity-50 disabled:shadow-none"
            style={{
              background: inputMessage.trim() ? 'linear-gradient(135deg, #2c7bb6 0%, #2068A6 100%)' : '#E5E7EB',
              color: inputMessage.trim() ? 'white' : '#9CA3AF'
            }}
          >
            <Send className="w-5 h-5 ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AIChat

