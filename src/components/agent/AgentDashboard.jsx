// components/agent/AgentDashboard.jsx
import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import AgentSidebar from './AgentSidebar'
import ChatWindow from '../client/ChatWindow'
import CustomerInfo from '../client/CustomerInfo'
import GroupCreationModal from './GroupCreationModal'
import { useTheme } from '../../hooks/useTheme'

const AgentDashboard = () => {
  const { theme } = useTheme()
  const activeChat = useSelector(state => state.chat.activeChat)
  const conversations = useSelector(state => state.chat.conversations)
  const groups = useSelector(state => state.chat.groups)
  
  // Separate states for customer info and group info
  const [showCustomerInfo, setShowCustomerInfo] = useState(false)
  const [showGroupInfo, setShowGroupInfo] = useState(false)
  const [showGroupModal, setShowGroupModal] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const getActiveConversation = () => {
    if (!activeChat) return null
    
    // Check if active chat is a group
    const group = groups.find(g => g.id === activeChat)
    if (group) return { ...group, isGroup: true }
    
    // Check if active chat is a direct conversation
    const conversation = conversations.find(c => c.id === activeChat)
    if (conversation) return { ...conversation, isGroup: false }
    
    return null
  }

  const activeConversation = getActiveConversation()

  // Toggle customer info for direct chats
  const handleToggleCustomerInfo = () => {
    setShowCustomerInfo(prev => !prev)
    // Close group info if open
    if (showGroupInfo) setShowGroupInfo(false)
  }

  // Toggle group info for group chats
  const handleToggleGroupInfo = () => {
    setShowGroupInfo(prev => !prev)
    // Close customer info if open
    if (showCustomerInfo) setShowCustomerInfo(false)
  }

  const handleCloseInfoPanels = () => {
    setShowCustomerInfo(false)
    setShowGroupInfo(false)
  }

  const handleDoubleClickCustomer = (customer) => {
    setSelectedCustomer(customer)
    setShowGroupModal(true)
  }

  const handleCloseGroupModal = () => {
    setShowGroupModal(false)
    setSelectedCustomer(null)
  }

  // Determine which info panel to show
  const shouldShowInfoPanel = showCustomerInfo || showGroupInfo
  const isGroupChat = activeConversation?.isGroup

  return (
    <div className={`h-screen w-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-200 overflow-hidden`}>
      <div className="flex h-full w-full">
        {/* Agent Sidebar */}
        <div className={`w-[450px] border-r ${theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} transition-colors duration-200 flex-shrink-0`}>
          <AgentSidebar onDoubleClickCustomer={handleDoubleClickCustomer} />
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {activeConversation ? (
            <ChatWindow 
              onToggleCustomerInfo={handleToggleCustomerInfo}
              onToggleGroupInfo={handleToggleGroupInfo}
              showCustomerInfo={showCustomerInfo}
              showGroupInfo={showGroupInfo}
              conversation={activeConversation}
              isGroup={activeConversation.isGroup}
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8">
              <div className="text-center max-w-md">
                <div className="w-32 h-32 mx-auto mb-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                  <svg className="w-16 h-16 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h2 className="text-3xl font-bold mb-4">Agent Dashboard</h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                  Select a conversation or double-click a customer to create a group
                </p>
                <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-green-50'}`}>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    👥 You can view all customer conversations and create group chats
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Info Sidebar - Updated to handle both types */}
        {shouldShowInfoPanel && (
          <div className={`w-[450px] border-l ${theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'} transition-all duration-300 flex-shrink-0`}>
            <CustomerInfo 
              onClose={handleCloseInfoPanels} 
              conversation={activeConversation}
              isGroup={isGroupChat}
            />
          </div>
        )}
      </div>

      {/* Group Creation Modal */}
      {showGroupModal && (
        <GroupCreationModal 
          customer={selectedCustomer}
          onClose={handleCloseGroupModal}
        />
      )}
    </div>
  )
}

export default AgentDashboard