import React from 'react';
import { MessageCircle, Users, Shield } from 'lucide-react';

const ClientDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <MessageCircle className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold">WhatsAppHub</span>
            </div>
            <nav className="flex space-x-8">
              <a href="#" className="text-blue-600 border-b-2 border-blue-600 px-3 py-2">Chat</a>
              <a href="#" className="text-gray-500 hover:text-gray-700 px-3 py-2">Contacts</a>
              <a href="#" className="text-gray-500 hover:text-gray-700 px-3 py-2">Settings</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome to Your WhatsApp Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Connect with agents and get support through secure, encrypted messaging
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <MessageCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-2">Start Chatting</h3>
            <p className="text-gray-600 text-center">Begin a conversation with our support team</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-2">Multiple Agents</h3>
            <p className="text-gray-600 text-center">Get help from various specialized agents</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-2">Secure Messages</h3>
            <p className="text-gray-600 text-center">All your conversations are end-to-end encrypted</p>
          </div>
        </div>

        {/* Chat Interface for Client */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold">Chat with Support Team</h2>
            <p className="text-green-600 text-sm">🔒 All messages are encrypted</p>
          </div>
          
          <div className="p-6">
            <div className="bg-gray-100 rounded-lg p-4 mb-4">
              <p className="text-gray-600">Select a support agent from the list to start chatting</p>
            </div>
            
            <div className="space-y-4">
              {/* Placeholder for chat messages */}
              <div className="text-center py-8 text-gray-500">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No active chat selected</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ClientDashboard;