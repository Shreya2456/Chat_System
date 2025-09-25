// components/client/ChatHeader.jsx - Updated for groups
import React from 'react'
import { useSelector } from 'react-redux'
import { useTheme } from '../../hooks/useTheme'
import { Phone, Video, Info, X, Users } from 'lucide-react'

const ChatHeader = ({ 
  conversation, 
  onToggleCustomerInfo, 
  onToggleGroupInfo, 
  showCustomerInfo, 
  showGroupInfo, 
  isGroup = false 
}) => {
  const { theme } = useTheme()

  if (!conversation) return null

  const isInfoOpen = isGroup ? showGroupInfo : showCustomerInfo

  return (
    <div className={`flex items-center justify-between p-6 border-b ${
      theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    }`}>
      <div className="flex items-center space-x-4">
        {isGroup ? (
          // Group header
          <div className="relative">
            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 ${
              theme === 'dark' ? 'border-gray-800' : 'border-white'
            } bg-green-500`}></div>
          </div>
        ) : (
          // Direct chat header
          <div className="relative">
            <img
              src={conversation.participant?.avatar}
              alt={conversation.participant?.name}
              className="w-14 h-14 rounded-full"
            />
            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 ${
              theme === 'dark' ? 'border-gray-800' : 'border-white'
            } ${
              conversation.participant?.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
            }`}></div>
          </div>
        )}
        
        <div>
          <h2 className="font-semibold text-xl">
            {isGroup ? conversation.name : conversation.participant?.name}
          </h2>
          <p className={`text-base ${
            isGroup 
              ? 'text-green-600 font-medium'
              : conversation.participant?.status === 'online' 
                ? 'text-green-600 font-medium' 
                : theme === 'dark' 
                  ? 'text-gray-400' 
                  : 'text-gray-500'
          }`}>
            {isGroup 
              ? `${conversation.participants?.length || 0} members • Group` 
              : conversation.participant?.status === 'online' ? 'Online • Available for chat' : 'Offline'
            }
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <button className={`p-3 rounded-xl transition-colors ${
          theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
        }`}>
          <Phone className="w-6 h-6" />
        </button>
        <button className={`p-3 rounded-xl transition-colors ${
          theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
        }`}>
          <Video className="w-6 h-6" />
        </button>
        
        {/* Info Button - Works for both group and direct chats */}
        <button 
          onClick={isGroup ? onToggleGroupInfo : onToggleCustomerInfo}
          className={`p-3 rounded-xl transition-all duration-200 ${
            isInfoOpen 
              ? 'bg-green-600 text-white hover:bg-green-700' 
              : theme === 'dark' 
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' 
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
        >
          {isInfoOpen ? <X className="w-6 h-6" /> : <Info className="w-6 h-6" />}
        </button>
      </div>
    </div>
  )
}

export default ChatHeader