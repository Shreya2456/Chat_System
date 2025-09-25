import React, { useState, useMemo } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setActiveChat } from '../../store/chatSlice'
import { logout } from '../../store/authSlice'
import { useTheme } from '../../hooks/useTheme'
import { Search, MessageCircle, Circle, Sun, Moon, LogOut } from 'lucide-react'
import { toast } from 'react-toastify'

const ChatSidebar = () => {
  const { theme, toggleTheme } = useTheme()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const conversations = useSelector(state => state.chat.conversations)
  const activeChat = useSelector(state => state.chat.activeChat)
  const [searchQuery, setSearchQuery] = useState('')

  // Filter conversations based on search query
  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations
    
    const query = searchQuery.toLowerCase()
    return conversations.filter(conversation => 
      conversation.participant.name.toLowerCase().includes(query) ||
      conversation.lastMessage.toLowerCase().includes(query)
    )
  }, [conversations, searchQuery])

  const handleLogout = () => {
    dispatch(logout())
    toast.success('Logged out successfully', {
      position: "top-right",
      autoClose: 2000,
    })
    setTimeout(() => {
      navigate('/login')
    }, 1000)
  }

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value)
  }

  const clearSearch = () => {
    setSearchQuery('')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className={`p-6 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-green-600">Chat Support</h1>
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg transition-all duration-200 ${
                theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={handleSearchChange}
            className={`w-full pl-12 pr-10 py-3 rounded-xl border text-lg ${
              theme === 'dark' 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500'
            } focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent`}
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xl font-bold"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-4">
          {/* Search results info */}
          {searchQuery && (
            <div className="mb-3 text-sm text-gray-500">
              Found {filteredConversations.length} conversation{filteredConversations.length !== 1 ? 's' : ''} for "{searchQuery}"
            </div>
          )}

          {filteredConversations.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              {searchQuery ? 'No conversations found' : 'No conversations available'}
            </div>
          ) : (
            filteredConversations.map(conversation => (
              <div
                key={conversation.id}
                onClick={() => dispatch(setActiveChat(conversation.id))}
                className={`flex items-center p-4 rounded-xl cursor-pointer transition-all duration-200 mb-3 ${
                  activeChat === conversation.id
                    ? 'bg-green-600 text-white shadow-lg'
                    : theme === 'dark'
                    ? 'hover:bg-gray-700 text-gray-200'
                    : 'hover:bg-gray-100 text-gray-700'
                }`}
              >
                <div className="relative">
                  <img
                    src={conversation.participant.avatar}
                    alt={conversation.participant.name}
                    className="w-14 h-14 rounded-full"
                  />
                  {conversation.participant.status === 'online' && (
                    <Circle className="absolute -bottom-1 -right-1 w-5 h-5 text-green-500 fill-current" />
                  )}
                </div>
                
                <div className="ml-4 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg truncate">{conversation.participant.name}</h3>
                    <span className={`text-sm ${
                      activeChat === conversation.id ? 'text-green-100' : 'text-gray-500'
                    }`}>
                      {new Date(conversation.messages[conversation.messages.length - 1]?.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className={`text-base truncate ${
                      activeChat === conversation.id ? 'text-green-100' : 'text-gray-500'
                    }`}>
                      {conversation.lastMessage}
                    </p>
                    {conversation.unreadCount > 0 && (
                      <span className={`text-sm font-semibold px-2 py-1 rounded-full min-w-[24px] text-center ${
                        activeChat === conversation.id 
                          ? 'bg-green-500 text-white' 
                          : 'bg-green-600 text-white'
                      }`}>
                        {conversation.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* User Profile Footer */}
      <div className={`p-6 border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=44&h=44&fit=crop&crop=face"
              alt="User"
              className="w-11 h-11 rounded-full"
            />
            <div className="ml-3">
              <h4 className="font-semibold text-base">You</h4>
              <p className="text-sm text-gray-500">Client</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
            }`}
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ChatSidebar