// components/client/MessageBubble.jsx - Updated for groups
import React from 'react'
import { useTheme } from '../../hooks/useTheme'
import { Check, CheckCheck, Lock } from 'lucide-react'

const MessageBubble = ({ message, isOwn, isGroup = false, showSender = false }) => {
  const { theme } = useTheme()

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sent':
        return <Check className="w-4 h-4" />
      case 'delivered':
        return <CheckCheck className="w-4 h-4" />
      case 'read':
        return <CheckCheck className="w-4 h-4 text-green-600" />
      default:
        return null
    }
  }

  // System messages styling
  if (message.isSystem) {
    return (
      <div className="flex justify-center my-4">
        <div className={`px-4 py-2 rounded-full text-sm ${
          theme === 'dark' ? 'bg-gray-800 text-gray-400' : 'bg-gray-100 text-gray-600'
        }`}>
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className={`flex w-full mb-2 ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] rounded-2xl px-4 py-3 mx-1 ${
        isOwn
          ? theme === 'dark'
            ? 'bg-green-600 text-white rounded-tr-sm'
            : 'bg-green-100 text-gray-900 rounded-tr-sm'
          : theme === 'dark'
          ? 'bg-gray-700 text-white rounded-tl-sm'
          : 'bg-white border border-gray-200 text-gray-900 rounded-tl-sm'
      }`}>
        {/* Sender name for group messages */}
        {isGroup && showSender && !isOwn && (
          <p className="text-xs font-semibold mb-1 opacity-80">{message.senderName}</p>
        )}
        
        <p className="text-lg leading-relaxed break-words">{message.content}</p>
        
        <div className={`flex items-center justify-end space-x-2 mt-2 ${
          isOwn ? 'text-green-100' : 'text-gray-500'
        }`}>
          {isOwn && message.encrypted && (
            <Lock className="w-4 h-4" />
          )}
          <span className="text-xs">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          {isOwn && getStatusIcon(message.status)}
        </div>

        {isOwn && message.encrypted && (
          <div className="flex items-center space-x-2 mt-1">
            <Lock className="w-3 h-3 text-green-200" />
            <span className="text-xs text-green-200">End-to-end encrypted</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default MessageBubble