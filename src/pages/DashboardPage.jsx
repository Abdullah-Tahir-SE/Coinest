import React from 'react';
import MainContent from '../components/MainContent';
import RightSidebar from '../components/RightSidebar';

const DashboardPage = ({ onNavigateToTransfer }) => {
  return (
    <div className="flex flex-row gap-3.5 min-h-full">
      <MainContent onNavigateToTransfer={onNavigateToTransfer} />
      <RightSidebar />
    </div>
  );
};

export default DashboardPage;
