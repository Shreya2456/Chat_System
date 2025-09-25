import React from 'react';
import { useSelector } from 'react-redux';
import { CheckCheck, Check } from 'lucide-react';

const MessageBubble = ({ message }) => {
  const { role } = useSelector(state => state.auth);
  const isAgent = role === 'agent';
  const isOwnMessage = message.sender === role;

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-xs lg:max-w-md rounded-lg p-3 ${
        isOwnMessage 
          ? 'bg-blue-600 text-white rounded-br-none' 
          : 'bg-gray-200 text-gray-900 rounded-bl-none'
      }`}>
        
        {/* Message Text */}
        <p className="text-sm">{message.text}</p>
        
        {/* Message Footer */}
        <div className={`flex items-center justify-between mt-1 text-xs ${
          isOwnMessage ? 'text-blue-200' : 'text-gray-500'
        }`}>
          <span>{formatTime(message.timestamp)}</span>
          
          <div className="flex items-center space-x-1 ml-2">
            {/* Encryption Tag for Customer Messages */}
            {!isAgent && !isOwnMessage && (
              <span className="text-xs opacity-75">🔒 encrypted</span>
            )}
            
            {/* Read Receipts for Own Messages */}
            {isOwnMessage && (
              <>
                {message.status === 'read' ? (
                  <CheckCheck className="h-3 w-3" />
                ) : message.status === 'delivered' ? (
                  <CheckCheck className="h-3 w-3 opacity-50" />
                ) : (
                  <Check className="h-3 w-3 opacity-50" />
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;