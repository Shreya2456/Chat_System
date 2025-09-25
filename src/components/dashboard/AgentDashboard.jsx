import React from 'react';
import Sidebar from '../chat/Sidebar';
import ChatWindow from '../chat/ChatWindow';
import CustomerInfo from '../chat/CustomerInfo';

const AgentDashboard = () => {
  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-200">
        <Sidebar />
      </div>
      
      {/* Main Chat Area */}
      <div className="flex-1 flex">
        <div className="flex-1">
          <ChatWindow />
        </div>
        
        {/* Customer Info Sidebar */}
        <div className="w-80 border-l border-gray-200">
          <CustomerInfo />
        </div>
      </div>
    </div>
  );
};

export default AgentDashboard;