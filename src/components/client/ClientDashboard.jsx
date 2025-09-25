import React, { useState, useMemo } from 'react'
import { useSelector } from 'react-redux'
import ChatSidebar from './ChatSidebar'
import ChatWindow from './ChatWindow'
import CustomerInfo from './CustomerInfo'
import { useTheme } from '../../hooks/useTheme'

const ClientDashboard = () => {
  const { theme } = useTheme()
  const activeChatId = useSelector(state => state.chat.activeChat)
  const conversations = useSelector(state => state.chat.conversations)
  const [showCustomerInfo, setShowCustomerInfo] = useState(false)

  // Find the active conversation based on activeChatId
  const activeConversation = useMemo(() => {
    return conversations.find(conv => conv.id === activeChatId)
  }, [activeChatId, conversations])

  const handleToggleCustomerInfo = () => {
    setShowCustomerInfo(!showCustomerInfo)
  }

  const handleCloseCustomerInfo = () => {
    setShowCustomerInfo(false)
  }

  // Determine if it's a group chat
  const isGroup = activeConversation?.type === 'group' || activeConversation?.isGroup || false

  return (
    <div className={`h-screen w-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-200 overflow-hidden`}>
      <div className="flex h-full w-full">
        {/* Sidebar */}
        <div className={`w-[600px] border-r ${theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} transition-colors duration-200 flex-shrink-0`}>
          <ChatSidebar />
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {activeConversation ? (
            <ChatWindow 
              conversation={activeConversation}
              onToggleCustomerInfo={handleToggleCustomerInfo}
              showCustomerInfo={showCustomerInfo}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8">
              <div className="text-center max-w-md">
                <div className="w-32 h-32 mx-auto mb-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <svg className="w-16 h-16 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold mb-4">Welcome to Support Chat</h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                  Select a conversation from the sidebar to start chatting with our support team
                </p>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-green-50'}`}>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    💬 Your conversations are end-to-end encrypted
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Customer Info Sidebar - FIXED: Added conversation and isGroup props */}
        {activeConversation && showCustomerInfo && (
          <div className={`w-[400px] border-l ${theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} transition-all duration-300 flex-shrink-0`}>
            <CustomerInfo 
              onClose={handleCloseCustomerInfo} 
              conversation={activeConversation}  // Add this line
              isGroup={isGroup}  // Add this line
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default ClientDashboard