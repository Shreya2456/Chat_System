// components/client/CustomerInfo.jsx - Fixed
import React from 'react'
import { useSelector } from 'react-redux'
import { useTheme } from '../../hooks/useTheme'
import { Shield, Mail, Phone, Calendar, Star, Clock, X, Users, UserPlus, Settings } from 'lucide-react'

const CustomerInfo = ({ onClose, isGroup = false, conversation }) => {
  const { theme } = useTheme()

  // Remove Redux selector and use the prop passed from AgentDashboard
  if (!conversation) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-gray-500">No conversation selected</p>
      </div>
    )
  }

  // Group specific data
  const groupMembers = conversation.participants || []
  const groupAdmins = conversation.admins || []

  return (
    <div className="h-full flex flex-col">
      {/* Header with Close Button */}
      <div className={`flex items-center justify-between p-6 border-b ${
        theme === 'dark' ? 'border-gray-700' : 'border-gray-200'
      }`}>
        <h3 className="text-xl font-bold">
          {isGroup ? 'Group Info' : 'Contact Info'}
        </h3>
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
        {isGroup ? (
          /* Group Info Content */
          <>
            {/* Group Header */}
            <div className="text-center mb-8">
              <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                <Users className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-2">{conversation.name || 'Group Chat'}</h3>
              <p className={`text-lg ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {groupMembers.length} members • {groupAdmins.length} admins
              </p>
            </div>

            {/* Group Actions */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button className={`flex items-center justify-center space-x-2 p-4 rounded-xl transition-colors ${
                theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}>
                <UserPlus className="w-5 h-5" />
                <span>Add Member</span>
              </button>
              <button className={`flex items-center justify-center space-x-2 p-4 rounded-xl transition-colors ${
                theme === 'dark' ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
              }`}>
                <Settings className="w-5 h-5" />
                <span>Group Settings</span>
              </button>
            </div>

            {/* Group Members Section */}
            <div className="mb-8">
              <h4 className={`font-bold text-xl mb-4 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Group Members ({groupMembers.length})
              </h4>
              
              <div className="space-y-3">
                {groupMembers.length > 0 ? (
                  groupMembers.map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="w-12 h-12 rounded-full"
                          />
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 ${
                            theme === 'dark' ? 'border-gray-800' : 'border-white'
                          } ${
                            member.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                          }`}></div>
                        </div>
                        <div>
                          <p className="font-semibold flex items-center space-x-2">
                            <span>{member.name}</span>
                            {groupAdmins.includes(member.id) && (
                              <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded-full">Admin</span>
                            )}
                          </p>
                          <p className={`text-sm ${
                            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                          }`}>
                            {member.status === 'online' ? 'Online' : 'Last seen recently'}
                          </p>
                        </div>
                      </div>
                      <button className={`p-2 rounded-lg ${
                        theme === 'dark' ? 'hover:bg-gray-600' : 'hover:bg-gray-200'
                      }`}>
                        <Mail className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-4">No members in this group</p>
                )}
              </div>
            </div>

            {/* Group Description */}
            <div>
              <h4 className={`font-bold text-xl mb-4 ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Group Description
              </h4>
              <p className={`p-4 rounded-xl ${
                theme === 'dark' ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'
              }`}>
                {conversation.description || 'No description available for this group.'}
              </p>
            </div>
          </>
        ) : (
          /* Personal Chat Info Content */
          <>
            {/* Personal Contact Header */}
            <div className="text-center mb-8">
              <img
                src={conversation.participant?.avatar}
                alt={conversation.participant?.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-green-500"
              />
              <h3 className="text-2xl font-bold mb-2">{conversation.participant?.name || 'Customer'}</h3>
              <p className={`text-lg ${
                theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
              }`}>
                {conversation.participant?.role || 'Customer'}
              </p>
              <div className="flex items-center justify-center space-x-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
            </div>

            {/* Encryption Notice */}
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
                Your personal messages are secured with end-to-end encryption. Only you and the support agent can read them.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h4 className={`font-bold text-xl mb-4 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>Contact Information</h4>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 rounded-xl">
                    <Mail className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className={`text-base ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>{conversation.participant?.email || 'Not available'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-3 rounded-xl">
                    <Phone className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className={`text-base ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>{conversation.participant?.phone || 'Not available'}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Information */}
              <div>
                <h4 className={`font-bold text-xl mb-4 ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>Chat Information</h4>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-3 rounded-xl">
                    <Calendar className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-semibold">Chat Started</p>
                      <p className={`text-base ${
                        theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {conversation.messages && conversation.messages.length > 0 
                          ? new Date(conversation.messages[0]?.timestamp).toLocaleDateString()
                          : 'No messages yet'
                        }
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 p-3 rounded-xl">
                    <Clock className="w-6 h-6 text-green-600" />
                    <div>
                      <p className="font-semibold">Status</p>
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${
                          conversation.participant?.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                        }`}></div>
                        <p className={`text-base ${
                          theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {conversation.participant?.status === 'online' ? 'Online now' : 'Last seen recently'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default CustomerInfo