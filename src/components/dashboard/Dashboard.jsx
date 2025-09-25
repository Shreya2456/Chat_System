import React from 'react';
import { useSelector } from 'react-redux';
import AgentDashboard from './AgentDashboard';
import ClientDashboard from './ClientDashboard';

const Dashboard = () => {
  const { role } = useSelector(state => state.auth);

  return (
    <div className="h-screen bg-gray-50">
      {role === 'agent' ? <AgentDashboard /> : <ClientDashboard />}
    </div>
  );
};

export default Dashboard;