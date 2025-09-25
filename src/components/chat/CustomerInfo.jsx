import React from 'react';
import { useSelector } from 'react-redux';
import { Mail, Phone, Calendar, MapPin } from 'lucide-react';

const CustomerInfo = () => {
  const { activeChat } = useSelector(state => state.chat);

  if (!activeChat) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500">
        Select a chat to view customer info
      </div>
    );
  }

  return (
    <div className="h-full p-6">
      <h3 className="text-lg font-semibold mb-4">Customer Information</h3>
      
      <div className="space-y-6">
        <div>
          <h4 className="font-medium text-gray-900 mb-2">Profile</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4 text-gray-400" />
              <span className="text-sm">email@example.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4 text-gray-400" />
              <span className="text-sm">+1 (555) 123-4567</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-2">Details</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span>Customer since: Jan 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-gray-400" />
              <span>Location: United States</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-2">Security</h4>
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center space-x-2 text-green-700">
              <span className="text-lg">🔒</span>
              <span className="text-sm font-medium">End-to-End Encrypted</span>
            </div>
            <p className="text-green-600 text-xs mt-1">
              Messages are secured with encryption. Only you and the customer can read them.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerInfo;