import React from 'react'
import { useSelector } from 'react-redux'
import { useTheme } from '../../hooks/useTheme'
import { Users, Mail, Phone, Calendar, Star, Clock, X, Shield } from 'lucide-react'

const GroupInfo = ({ onClose }) => {
  const { theme } = useTheme()
  const activeChat = useSelector(state => state.chat.activeChat)
  const conversations = useSelector(state => state.chat.conversations)
  const conversation = conversations.find(conv => conv.id === activeChat)

  if (!conversation) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-gray-500">No conversation selected</p>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header with Close Button */}
      <div className={`flex items-center justify-between p-6 border-b ${
        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <h3 className="text-xl font-bold">Group Info</h3>
        <button 
          onClick={onClose}
          className={`p-2 rounded-lg transition-colors ${
            theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'
          }`}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="text-center mb-8">
          <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
            <Users className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-2">{conversation.name}</h3>
          <p className={`text-lg ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {conversation.participants?.length} members
          </p>
        </div>

        <div className={`p-6 rounded-2xl mb-8 ${
          theme === 'dark' ? 'bg-gray-700' : 'bg-green-50'
        }`}>
          <div className="flex items-center space-x-3 mb-3">
            <Shield className="w-6 h-6 text-green-600" />
            <span className="font-bold text-green-600 text-lg">End-to-End Encrypted</span>
          </div>
          <p className={`text-base ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Your group messages are secured with end-to-end encryption. Only group members can read them.
          </p>
        </div>

        <div>
          <h4 className={`font-bold text-xl mb-4 ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
          }`}>Group Members</h4>
          
          <div className="space-y-4">
            {conversation.participants?.map((participant) => (
              <div key={participant.id} className="flex items-center space-x-4 p-3 rounded-xl">
                <img
                  src={participant.avatar}
                  alt={participant.name}
                  className="w-12 h-12 rounded-full"
                />
                <div className="flex-1">
                  <p className="font-semibold">{participant.name}</p>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      participant.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                    }`}></div>
                    <p className={`text-base ${
                      theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {participant.status === 'online' ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default GroupInfo