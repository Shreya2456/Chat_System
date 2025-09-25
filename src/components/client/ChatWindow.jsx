// components/client/ChatWindow.jsx - Updated for proper group handling
import React, { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import ChatHeader from './ChatHeader'
import MessageBubble from './MessageBubble'
import MessageInput from './MessageInput'
import { useTheme } from '../../hooks/useTheme'

const ChatWindow = ({ 
  onToggleCustomerInfo, 
  onToggleGroupInfo, 
  showCustomerInfo, 
  showGroupInfo, 
  conversation, 
  isGroup = false 
}) => {
  const { theme } = useTheme()
  const typingUsers = useSelector(state => state.chat.typingUsers)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [conversation?.messages])

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-4 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-600 dark:text-gray-400">No conversation selected</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full">
      {/* Updated ChatHeader with group info support */}
      <ChatHeader 
        conversation={conversation} 
        onToggleCustomerInfo={onToggleCustomerInfo}
        onToggleGroupInfo={onToggleGroupInfo}
        showCustomerInfo={showCustomerInfo}
        showGroupInfo={showGroupInfo}
        isGroup={isGroup}
      />
      
      {/* Messages Area */}
      <div className={`flex-1 overflow-y-auto ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
        <div className="w-full px-1 py-2">
          {conversation.messages && conversation.messages.length > 0 ? (
            conversation.messages.map(message => (
              <MessageBubble 
                key={message.id} 
                message={message} 
                isOwn={message.sender.includes('agent') || message.sender === 'system'}
                isGroup={isGroup}
                showSender={isGroup && message.sender !== 'system'}
                // Pass participant info for group messages to show sender names
                senderName={isGroup ? getSenderName(conversation, message) : null}
              />
            ))
          ) : (
            <div className="flex items-center justify-center h-40">
              <p className="text-gray-500 dark:text-gray-400">No messages yet. Start the conversation!</p>
            </div>
          )}
          
          {typingUsers.length > 0 && (
            <div className="flex items-center space-x-3 pl-1 mb-2">
              <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="bg-gray-200 dark:bg-gray-700 rounded-2xl px-6 py-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-3 h-3 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      <MessageInput conversationId={conversation.id} isGroup={isGroup} />
    </div>
  )
}

// Helper function to get sender name for group messages
const getSenderName = (conversation, message) => {
  if (!conversation.participants || message.sender === 'system') return null
  
  const participant = conversation.participants.find(p => p.id === message.senderId)
  return participant ? participant.name : 'Unknown'
}

export default ChatWindow