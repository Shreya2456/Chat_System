import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveChat } from '../../store/chatSlice';
import { Search, Users, MessageCircle } from 'lucide-react';

const Sidebar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { chats, agents, customers, activeChat } = useSelector(state => state.chat);
  const dispatch = useDispatch();

  // Mock data
  const mockChats = [
    { id: 1, name: 'John Doe', lastMessage: 'Hello there!', unread: 2, type: 'customer' },
    { id: 2, name: 'Jane Smith', lastMessage: 'Thanks for helping', unread: 0, type: 'customer' },
  ];

  const handleRightClick = (e, chat) => {
    e.preventDefault();
    // Context menu logic for creating groups
    console.log('Right click on:', chat.name);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Search Bar */}
      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Chats List */}
      <div className="flex-1 overflow-y-auto">
        {mockChats.map(chat => (
          <div
            key={chat.id}
            className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
              activeChat?.id === chat.id ? 'bg-blue-50' : ''
            }`}
            onClick={() => dispatch(setActiveChat(chat))}
            onContextMenu={(e) => handleRightClick(e, chat)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{chat.name}</h3>
                  <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                </div>
              </div>
              {chat.unread > 0 && (
                <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                  {chat.unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
