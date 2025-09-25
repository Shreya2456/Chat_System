// components/agent/GroupCreationModal.jsx
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createGroup, setActiveChat } from '../../store/chatSlice'
import { useTheme } from '../../hooks/useTheme'
import { X, Users, UserCheck, MessageCircle } from 'lucide-react'
import { toast } from 'react-toastify'

const GroupCreationModal = ({ customer, onClose }) => {
  const { theme } = useTheme()
  const dispatch = useDispatch()
  const agents = useSelector(state => state.chat.agents)
  const [groupName, setGroupName] = useState('')

  const handleCreateGroup = () => {
    if (customer) {
      const newGroup = {
        customerId: customer.id,
        groupName: groupName || `Support Team + ${customer.name}`
      }
      
      dispatch(createGroup(newGroup))
      
      // Show success message
      toast.success(`Group "${newGroup.groupName}" created successfully!`, {
        position: "top-right",
        autoClose: 3000,
      })
      
      onClose()
    }
  }

  if (!customer) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`rounded-2xl w-full max-w-md ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'}`}>
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center space-x-3">
            <Users className="w-6 h-6 text-green-600" />
            <h2 className="text-xl font-bold">Create Group Chat</h2>
          </div>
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
        <div className="p-6">
          {/* Customer Info */}
          <div className="flex items-center space-x-3 mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-900">
            <img
              src={customer.avatar}
              alt={customer.name}
              className="w-12 h-12 rounded-full"
            />
            <div>
              <h3 className="font-semibold">{customer.name}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">Customer</p>
            </div>
            <UserCheck className="w-5 h-5 text-green-600 ml-auto" />
          </div>

          {/* Group Name Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Group Name</label>
            <input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder={`Support Team + ${customer.name}`}
              className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500 ${
                theme === 'dark'
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-500'
              }`}
            />
          </div>

          {/* Participants List */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-3">Group Participants</label>
            <div className="space-y-3 max-h-40 overflow-y-auto">
              {/* Customer */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-gray-100 dark:bg-gray-700">
                <div className="flex items-center space-x-3">
                  <img
                    src={customer.avatar}
                    alt={customer.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="font-medium">{customer.name}</span>
                </div>
                <span className="text-sm text-green-600 bg-green-100 dark:bg-green-900 px-2 py-1 rounded">Customer</span>
              </div>

              {/* Agents */}
              {agents.map(agent => (
                <div key={agent.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-100 dark:bg-gray-700">
                  <div className="flex items-center space-x-3">
                    <img
                      src={agent.avatar}
                      alt={agent.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="font-medium">{agent.name}</span>
                  </div>
                  <span className="text-sm text-blue-600 bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">Agent</span>
                </div>
              ))}
            </div>
          </div>

          {/* Total Participants */}
          <div className={`p-4 rounded-lg mb-6 ${theme === 'dark' ? 'bg-gray-700' : 'bg-green-50'}`}>
            <div className="flex items-center justify-between text-sm">
              <span>Total Participants</span>
              <span className="font-semibold text-lg">{agents.length + 1} members</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
              All agents will be automatically added to this group
            </p>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors ${
                theme === 'dark'
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleCreateGroup}
              disabled={!groupName.trim()}
              className={`flex-1 py-3 px-4 rounded-xl font-medium transition-colors flex items-center justify-center ${
                groupName.trim()
                  ? 'bg-green-600 text-white hover:bg-green-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Create Group
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GroupCreationModal