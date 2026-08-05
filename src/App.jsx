import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import DashboardPage from './pages/DashboardPage';
import TransferPage from './pages/TransferPage';
import PaymentPage from './pages/PaymentPage';
import TransactionsPage from './pages/TransactionsPage';
import InvoicesPage from './pages/InvoicesPage';
import CardsPage from './pages/CardsPage';
import SavingPlansPage from './pages/SavingPlansPage';
import InvestmentsPage from './pages/InvestmentsPage';
import InboxPage from './pages/InboxPage';
import PromosPage from './pages/PromosPage';
import InsightsPage from './pages/InsightsPage';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen w-full bg-[#ECF4E9] p-3 md:p-4 font-sans antialiased text-[#1C1C1C] overflow-y-auto select-none">
      <div className="w-full max-w-[1440px] mx-auto relative flex">
        {/* Fixed Left Sidebar (position: fixed; top: 0; left: 0; bottom: 0; z-index: 1000;) */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content Wrapper Offset by Sidebar Width (margin-left: 145px) */}
        <div className="flex-1 ml-[145px] flex flex-col bg-white rounded-[22px] shadow-sm border border-[#E2E8D5] p-3.5 md:p-4 justify-between h-auto">
          {/* Main Content Area with Page Transition Animation */}
          <div key={activeTab} className="flex-1 h-auto animate-fadeIn animate-slideUp">
            {activeTab === 'transfer' ? (
              <TransferPage onNavigateToPayment={() => setActiveTab('payments')} />
            ) : activeTab === 'transactions' ? (
              <TransactionsPage />
            ) : activeTab === 'payments' ? (
              <PaymentPage onNavigateToTransfer={() => setActiveTab('transfer')} />
            ) : activeTab === 'invoices' ? (
              <InvoicesPage />
            ) : activeTab === 'cards' ? (
              <CardsPage />
            ) : (activeTab === 'savings' || activeTab === 'saving_plans') ? (
              <SavingPlansPage />
            ) : activeTab === 'investments' ? (
              <InvestmentsPage />
            ) : activeTab === 'inbox' ? (
              <InboxPage />
            ) : activeTab === 'promos' ? (
              <PromosPage />
            ) : activeTab === 'insights' ? (
              <InsightsPage />
            ) : (
              <DashboardPage onNavigateToTransfer={() => setActiveTab('transfer')} />
            )}
          </div>
          <div className="mt-8">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
