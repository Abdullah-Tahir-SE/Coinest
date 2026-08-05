import React, { useState } from 'react';
import { 
  LayoutGrid, 
  CreditCard, 
  ArrowLeftRight, 
  FileText, 
  Wallet, 
  PiggyBank, 
  TrendingUp, 
  Inbox, 
  Percent, 
  LineChart,
  Lock,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const Sidebar = ({ activeTab = 'dashboard', setActiveTab }) => {
  const [paymentsOpen, setPaymentsOpen] = useState(true);

  return (
    <aside className="fixed top-0 left-0 bottom-0 h-screen w-[140px] z-[1000] p-3 pt-4 flex flex-col justify-between overflow-y-auto scrollbar-none select-none bg-[#ECF4E9]">
      <div className="flex flex-col gap-2.5">
        {/* Logo */}
        <div 
          onClick={() => setActiveTab && setActiveTab('dashboard')}
          className="flex items-center gap-1.5 pl-1 shrink-0 cursor-pointer group transition-transform duration-300 hover:scale-105"
        >
          <div className="grid grid-cols-2 gap-[2px] group-hover:rotate-6 transition-transform duration-300">
            <span className="w-1.5 h-1.5 bg-[#1E4841] rounded-tl-[3px] rounded-tr-[1px] rounded-bl-[1px] rounded-br-[1px]"></span>
            <span className="w-1.5 h-1.5 bg-[#1E4841] rounded-full"></span>
            <span className="w-1.5 h-1.5 bg-[#1E4841] rounded-full"></span>
            <span className="w-1.5 h-1.5 bg-[#1E4841] rounded-tl-[1px] rounded-tr-[3px] rounded-bl-[4px] rounded-br-[1px]"></span>
          </div>
          <h2 className="text-[12.5px] font-bold tracking-wider text-[#1E4841]">COINEST</h2>
        </div>

        {/* Navigation */}
        <nav className="w-full">
          <ul className="flex flex-col gap-0.5">
            
            {/* Dashboard */}
            <li 
              onClick={() => setActiveTab && setActiveTab('dashboard')}
              className={`group flex items-center gap-2 py-1 px-2.5 rounded-full cursor-pointer font-medium transition-all duration-200 hover:translate-x-0.5 w-full ${
                activeTab === 'dashboard' 
                  ? 'bg-[#BBF49C] text-[#1E4841] font-semibold shadow-2xs scale-[1.02]' 
                  : 'text-[#667085] hover:bg-black/5 hover:text-[#1E4841]'
              }`}
            >
              <LayoutGrid size={13} strokeWidth={2.2} className="shrink-0 transition-transform duration-200 group-hover:scale-110" />
              <span className="text-[11px] truncate">Dashboard</span>
            </li>

            {/* Payments Dropdown Menu */}
            <li className="flex flex-col w-full">
              <div 
                onClick={() => setPaymentsOpen(!paymentsOpen)}
                className={`group flex items-center gap-2 py-1 px-2.5 rounded-full cursor-pointer font-medium transition-all duration-200 hover:translate-x-0.5 w-full ${
                  (activeTab === 'payments' || activeTab === 'transfer') 
                    ? 'bg-[#BBF49C]/40 text-[#1E4841] font-semibold' 
                    : 'text-[#667085] hover:bg-black/5 hover:text-[#1E4841]'
                }`}
              >
                <CreditCard size={13} strokeWidth={2.2} className="shrink-0 transition-transform duration-200 group-hover:scale-110" />
                <span className="text-[11px] truncate">Payments</span>
                {paymentsOpen ? (
                  <ChevronUp size={10} className="ml-auto shrink-0 opacity-70 transition-transform duration-200" />
                ) : (
                  <ChevronDown size={10} className="ml-auto shrink-0 opacity-70 transition-transform duration-200" />
                )}
              </div>

              {/* Sub-items: Transfer & Payment */}
              {paymentsOpen && (
                <ul className="flex flex-col gap-0.5 pl-3.5 mt-0.5 border-l-2 border-[#BBF49C] ml-3.5 my-0.5 animate-slideDown">
                  <li 
                    onClick={() => setActiveTab && setActiveTab('transfer')}
                    className={`py-1 px-2.5 rounded-full cursor-pointer text-[10.5px] font-semibold transition-all duration-200 hover:translate-x-0.5 w-full ${
                      activeTab === 'transfer' 
                        ? 'bg-[#BBF49C] text-[#1E4841] shadow-2xs' 
                        : 'text-[#667085] hover:bg-black/5 hover:text-[#1E4841]'
                    }`}
                  >
                    Transfer
                  </li>
                  <li 
                    onClick={() => setActiveTab && setActiveTab('payments')}
                    className={`py-1 px-2.5 rounded-full cursor-pointer text-[10.5px] font-semibold transition-all duration-200 hover:translate-x-0.5 w-full ${
                      activeTab === 'payments' 
                        ? 'bg-[#BBF49C] text-[#1E4841] shadow-2xs' 
                        : 'text-[#667085] hover:bg-black/5 hover:text-[#1E4841]'
                    }`}
                  >
                    Payment
                  </li>
                </ul>
              )}
            </li>

            {/* Other Sidebar Items */}
            {[
              { id: 'transactions', icon: ArrowLeftRight, label: 'Transactions' },
              { id: 'invoices', icon: FileText, label: 'Invoices' },
              { id: 'cards', icon: Wallet, label: 'Cards' },
              { id: 'savings', icon: PiggyBank, label: 'Saving Plans' },
              { id: 'investments', icon: TrendingUp, label: 'Investments' },
              { id: 'inbox', icon: Inbox, label: 'Inbox' },
              { id: 'promos', icon: Percent, label: 'Promos' },
              { id: 'insights', icon: LineChart, label: 'Insights' }
            ].map((item) => {
              const isActive = activeTab === item.id;
              return (
                <li 
                  key={item.id} 
                  onClick={() => setActiveTab && setActiveTab(item.id)}
                  className={`group flex items-center gap-2 py-1 px-2.5 rounded-full cursor-pointer font-medium transition-all duration-200 hover:translate-x-0.5 w-full ${
                    isActive 
                      ? 'bg-[#BBF49C] text-[#1E4841] font-semibold shadow-2xs scale-[1.02]' 
                      : 'text-[#667085] hover:bg-black/5 hover:text-[#1E4841]'
                  }`}
                >
                  <item.icon size={13} strokeWidth={2.2} className="shrink-0 transition-transform duration-200 group-hover:scale-110" />
                  <span className="text-[11px] truncate">{item.label}</span>
                  {item.badge && <span className="ml-auto bg-[#FF5252] text-white text-[8px] font-bold py-[1px] px-[4px] rounded-full shrink-0 animate-pulse">{item.badge}</span>}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Pro Card */}
      <div className="bg-[#1E4841] rounded-[14px] p-2.5 text-white shrink-0 relative overflow-hidden shadow-xs flex flex-col items-start gap-1 mt-4 transition-all duration-300 hover:shadow-lg hover:shadow-[#1E4841]/20">
        {/* Decorative pattern circles */}
        <div className="absolute -top-3 -right-3 w-10 h-10 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute top-5 -right-4 w-8 h-8 bg-white/10 rounded-full animate-pulse"></div>
        
        <div className="bg-white text-[#1E4841] w-4 h-4 flex items-center justify-center rounded-xs mb-0.5 relative z-10 shadow-xs">
          <Lock size={9} />
        </div>
        <p className="text-[8.5px] leading-tight mb-1 text-white/90 text-left relative z-10 font-medium">
          Gain full access to your finances with detailed analytics and graphs
        </p>
        <button className="bg-[#BBF49C] text-[#1E4841] font-bold text-[8.5px] py-0.5 px-2 rounded-md transition-all duration-200 hover:scale-105 hover:bg-[#a9ee85] active:scale-95 relative z-10 cursor-pointer shadow-xs">
          Get Pro
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
