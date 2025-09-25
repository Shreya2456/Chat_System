// components/client/MessageInput.jsx
import React, { useState } from 'react'
import EmojiPicker from '../common/EmojiPicker'
import { Paperclip, Send } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

const MessageInput = ({ conversationId, isGroup }) => {
  const [message, setMessage] = useState('')
  const { theme } = useTheme()

  const handleEmojiSelect = (emoji) => {
    setMessage(prev => prev + emoji)
    document.getElementById('message-input')?.focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      console.log('Sending message:', message)
      setMessage('')
    }
  }

  const handleAttachmentClick = () => {
    console.log('Attachment button clicked')
    // Create hidden file input
    const fileInput = document.createElement('input')
    fileInput.type = 'file'
    fileInput.accept = 'image/*, .pdf, .doc, .docx, .txt'
    fileInput.multiple = true
    fileInput.onchange = (e) => {
      const files = e.target.files
      console.log('Selected files:', files)
      // Handle file upload logic here
    }
    fileInput.click()
  }

  return (
    <div className={`p-4 border-t ${
      theme === 'dark' ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'
    }`}>
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        {/* Left Side: Attachment and Emoji together */}
        <div className="flex items-center space-x-1">
          
          {/* Emoji Picker */}
          <EmojiPicker onEmojiSelect={handleEmojiSelect} position="top" />
          {/* Attachment Button */}
          <button
            type="button"
            onClick={handleAttachmentClick}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' 
                ? 'hover:bg-gray-700 text-gray-300' 
                : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Attach file"
          >
            <Paperclip className="w-5 h-5" />
          </button>

        </div>

        {/* Message Input */}
        <input
          id="message-input"
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type a message..."
          className={`flex-1 px-4 py-3 rounded-full border focus:outline-none focus:ring-2 focus:ring-green-500 ${
            theme === 'dark' 
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
              : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
          }`}
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!message.trim()}
          className={`p-3 rounded-full transition-colors ${
            message.trim() 
              ? 'bg-green-500 text-white hover:bg-green-600' 
              : theme === 'dark'
                ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </form>

      {/* File type hints */}
      <div className={`text-xs mt-2 text-center ${
        theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
      }`}>
        Supports: images, documents, PDFs (max 25MB)
      </div>
    </div>
  )
}

export default MessageInput