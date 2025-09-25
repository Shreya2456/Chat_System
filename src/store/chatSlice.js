// store/slices/chatSlice.js
import { createSlice } from '@reduxjs/toolkit'

// Mock data for agents and customers
const mockAgents = [
  { id: 'agent1', name: 'John Doe', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face', status: 'online', role: 'agent' },
  { id: 'agent2', name: 'Jane Smith', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face', status: 'online', role: 'agent' },
  { id: 'agent3', name: 'Mike Johnson', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face', status: 'offline', role: 'agent' }
]

const mockCustomers = [
  { id: 'customer1', name: 'Alice Brown', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face', status: 'online', role: 'client' },
  { id: 'customer2', name: 'Bob Wilson', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face', status: 'online', role: 'client' },
  { id: 'customer3', name: 'Carol Davis', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face', status: 'offline', role: 'client' }
]

const chatSlice = createSlice({
  name: 'chat',
  initialState: {
    activeChat: null,
    conversations: [
      {
        id: '1',
        type: 'direct',
        participant: mockCustomers[0],
        messages: [
          {
            id: '1',
            sender: 'agent1',
            senderName: 'John Doe',
            content: 'Hello! How can I help you today?',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            status: 'delivered',
            encrypted: false
          },
          {
            id: '2',
            sender: 'customer1',
            senderName: 'Alice Brown',
            content: 'I need help with my order',
            timestamp: new Date(Date.now() - 3500000).toISOString(),
            status: 'read',
            encrypted: true
          }
        ],
        unreadCount: 0,
        lastMessage: 'I need help with my order'
      },
      {
        id: '2',
        type: 'direct',
        participant: mockCustomers[1],
        messages: [
          {
            id: '1',
            sender: 'agent2',
            senderName: 'Jane Smith',
            content: 'Hi there! What can I assist you with?',
            timestamp: new Date(Date.now() - 7200000).toISOString(),
            status: 'delivered',
            encrypted: false
          }
        ],
        unreadCount: 1,
        lastMessage: 'Hi there! What can I assist you with?'
      }
    ],
    groups: [
      {
        id: 'group1',
        type: 'group',
        name: 'Support Team + Alice Brown',
        participants: [...mockAgents, mockCustomers[0]],
        messages: [
          {
            id: '1',
            sender: 'agent1',
            senderName: 'John Doe',
            content: 'Welcome to the group chat!',
            timestamp: new Date(Date.now() - 1800000).toISOString(),
            status: 'delivered',
            encrypted: false
          }
        ],
        unreadCount: 0,
        lastMessage: 'Welcome to the group chat!'
      }
    ],
    typingUsers: [],
    agents: mockAgents,
    customers: mockCustomers
  },
  reducers: {
    setActiveChat: (state, action) => {
      state.activeChat = action.payload
    },
    sendMessage: (state, action) => {
      const { conversationId, message, isGroup = false } = action.payload
      
      if (isGroup) {
        const group = state.groups.find(group => group.id === conversationId)
        if (group) {
          const newMessage = {
            ...message,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            status: 'sent'
          }
          group.messages.push(newMessage)
          group.lastMessage = message.content
        }
      } else {
        const conversation = state.conversations.find(conv => conv.id === conversationId)
        if (conversation) {
          const newMessage = {
            ...message,
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            status: 'sent'
          }
          conversation.messages.push(newMessage)
          conversation.lastMessage = message.content
        }
      }
    },
    // store/slices/chatSlice.js - Update createGroup reducer
createGroup: (state, action) => {
  const { customerId, groupName } = action.payload
  const customer = state.customers.find(c => c.id === customerId)
  
  if (customer) {
    const newGroup = {
      id: `group_${Date.now()}`,
      type: 'group',
      name: groupName,
      participants: [...state.agents, customer],
      messages: [
        {
          id: `msg_${Date.now()}`,
          sender: 'system',
          senderName: 'System',
          content: `Group "${groupName}" was created. All agents and ${customer.name} have been added.`,
          timestamp: new Date().toISOString(),
          status: 'delivered',
          encrypted: false,
          isSystem: true
        }
      ],
      unreadCount: 0,
      lastMessage: `Group "${groupName}" was created`
    }
    
    state.groups.push(newGroup)
    state.activeChat = newGroup.id // Automatically set the new group as active
  }
},
    updateMessageStatus: (state, action) => {
      const { conversationId, messageId, status, isGroup = false } = action.payload
      
      const targetArray = isGroup ? state.groups : state.conversations
      const conversation = targetArray.find(conv => conv.id === conversationId)
      
      if (conversation) {
        const message = conversation.messages.find(msg => msg.id === messageId)
        if (message) {
          message.status = status
        }
      }
    },
    setTyping: (state, action) => {
      const { userId, isTyping } = action.payload
      if (isTyping) {
        if (!state.typingUsers.includes(userId)) {
          state.typingUsers.push(userId)
        }
      } else {
        state.typingUsers = state.typingUsers.filter(id => id !== userId)
      }
    }
  }
})

export const { setActiveChat, sendMessage, createGroup, updateMessageStatus, setTyping } = chatSlice.actions
export default chatSlice.reducer