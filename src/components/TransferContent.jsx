import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  Plus, 
  Send, 
  CreditCard, 
  Wallet,
  SlidersHorizontal,
  ChevronDown,
  Copy,
  MoreHorizontal
} from 'lucide-react';

const recipientAccounts = [
  { id: 1, name: 'Abe Reeves', account: '120987654322', avatar: '#BBF49C' },
  { id: 2, name: 'Audrey Murphy', account: '120987654328', avatar: '#CBE5C1' },
  { id: 3, name: 'Bob Johnson', account: '120987654324', avatar: '#A0B498' },
  { id: 4, name: 'Cho Wan Kim', account: '120987654327', avatar: '#7E8F76' },
  { id: 5, name: 'Cyntia Watson', account: '120987654323', avatar: '#BBF49C' },
  { id: 6, name: 'Edna Connors', account: '120987654321', avatar: '#CBE5C1' },
  { id: 7, name: 'Jade Brown', account: '120987654325', avatar: '#BBF49C' },
  { id: 8, name: 'Miles Sanders', account: '120987654326', avatar: '#1E4841', textColor: 'white' },
];

const recentTransfersData = [
  { name: 'Bob Johnson', account: '120987654324', amount: '$560', status: 'Successful', statusType: 'success', avatar: '#BBF49C' },
  { name: 'Abe Reeves', account: '120987654322', amount: '$1,000', status: 'Pending', statusType: 'pending', avatar: '#CBE5C1' },
  { name: 'Miles Sanders', account: '120987654326', amount: '$350', status: 'Successful', statusType: 'success', avatar: '#1E4841', textColor: 'white' },
];

const TransferContent = () => {
  const [selectedTab, setSelectedTab] = useState('local'); // 'local' | 'international'
  const [selectedRecipient, setSelectedRecipient] = useState(recipientAccounts[6]); // Jade Brown
  const [selectedCard, setSelectedCard] = useState('mastercard'); // 'mastercard' | 'visa'
  const [amount, setAmount] = useState('250.00');
  const [transferMethod] = useState('Instant Transfer');
  const [note, setNote] = useState('Payment for shared vacation expenses');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubHeaderNav, setActiveSubHeaderNav] = useState('transfer');

  const filteredRecipients = recipientAccounts.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.account.includes(searchQuery)
  );

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-2">
      
      {/* Top Header */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-base font-bold text-[#1E4841]">Transfer</h1>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <div className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5">
              <MessageSquare size={12} />
            </div>
            <div className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5 relative">
              <Bell size={12} />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#FF5252] rounded-full"></span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 cursor-pointer pl-1">
            <span className="font-semibold text-[11px] text-[#1E4841]">Andrew Forbist</span>
            <div className="w-6.5 h-6.5 rounded-full bg-[#BBF49C] shrink-0"></div>
          </div>
        </div>
      </header>

      {/* Main Grid Content (Left Column & Right Column Matching Heights) */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch">
        
        {/* LEFT COLUMN (Recipients & Sub-Header Quick Actions) */}
        <div className="col-span-4 flex flex-col gap-3.5 h-full">
          
          {/* Top Quick Navigation Sub-Header (Transfer, Payment, Virtual Acc, Top Up) */}
          <div className="bg-[#F4F6F0] rounded-[16px] p-1.5 border border-[#EAEFE0] grid grid-cols-4 gap-1 shrink-0">
            {[
              { id: 'transfer', icon: Send, label: 'Transfer' },
              { id: 'payment', icon: CreditCard, label: 'Payment' },
              { id: 'virtual', icon: Wallet, label: 'Virtual Acc' },
              { id: 'topup', icon: Plus, label: 'Top Up' }
            ].map(item => {
              const isActive = activeSubHeaderNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSubHeaderNav(item.id)}
                  className={`flex flex-col items-center gap-1 py-1.5 px-1 rounded-[12px] cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-[#EBF3EB] border border-[#BBF49C] text-[#1E4841] shadow-2xs' 
                      : 'text-[#666] hover:text-[#1E4841] hover:bg-black/5'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isActive ? 'bg-[#BBF49C] text-[#1E4841]' : 'bg-white text-[#666]'}`}>
                    <item.icon size={11} />
                  </div>
                  <span className="text-[9px] font-bold truncate max-w-full">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Recipients Account Search & List Container */}
          <div className="bg-white rounded-[18px] p-3.5 pb-6 border border-[#EAEFE0] flex flex-col justify-between flex-1 shadow-2xs">
            
            {/* Search Input */}
            <div className="relative mb-2 shrink-0 flex items-center gap-1.5">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Search account" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#F4F6F0] rounded-full py-1.5 pl-3.5 pr-7 w-full text-[10px] focus:outline-none placeholder:text-[#999] border-none"
                />
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#999]" size={11} />
              </div>
              <button className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] shrink-0 hover:bg-black/5 cursor-pointer">
                <SlidersHorizontal size={11} />
              </button>
            </div>

            {/* Recipients Contacts List */}
            <div className="flex flex-col gap-1.5">
              {filteredRecipients.map((rec) => {
                const isSelected = selectedRecipient.id === rec.id;
                return (
                  <div
                    key={rec.id}
                    onClick={() => setSelectedRecipient(rec)}
                    className={`flex items-center gap-2.5 py-1.5 px-2.5 rounded-[12px] cursor-pointer border transition-all ${
                      isSelected
                        ? 'bg-[#F4F6F0] border-[#BBF49C] shadow-2xs'
                        : 'bg-white border-[#F0F4E8] hover:bg-[#F9FBF8]'
                    }`}
                  >
                    <div 
                      className="w-6.5 h-6.5 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0"
                      style={{ backgroundColor: rec.avatar, color: rec.textColor || '#1E4841' }}
                    >
                      {rec.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold text-[#1E4841] truncate leading-tight">{rec.name}</p>
                      <p className="text-[8px] text-[#888] font-medium leading-tight">{rec.account}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Add New Recipient Button inside Card Boundary */}
            <div className="pt-3 mt-2 border-t border-[#F0F4E8] shrink-0">
              <button className="w-full py-2.5 bg-[#1E4841] text-white font-bold text-[10.5px] rounded-[10px] hover:bg-[#15342F] transition-colors shadow-2xs cursor-pointer text-center">
                Add New Recipient
              </button>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN (Recent Transfer & Transfer Form Stretching Height) */}
        <div className="col-span-8 flex flex-col gap-3.5 h-full">
          
          {/* Top Recent Transfer Section */}
          <div className="bg-white rounded-[18px] p-3.5 border border-[#EAEFE0] shadow-2xs shrink-0">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-[#1E4841] text-[11.5px]">Recent Transfer</h3>
              <button className="text-[9.5px] font-bold text-[#666] hover:text-[#1E4841] cursor-pointer">Show More</button>
            </div>

            {/* 3 Horizontal Cards Side by Side */}
            <div className="grid grid-cols-3 gap-2.5">
              {recentTransfersData.map((item, idx) => (
                <div key={idx} className="bg-[#F8FAF6] rounded-[12px] p-2.5 border border-[#EAEFE0] flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <div 
                      className="w-6.5 h-6.5 rounded-full flex items-center justify-center font-bold text-[9px] shrink-0"
                      style={{ backgroundColor: item.avatar, color: item.textColor || '#1E4841' }}
                    >
                      {item.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9.5px] font-bold text-[#1E4841] truncate leading-tight">{item.name}</p>
                      <p className="text-[7.5px] text-[#888] leading-tight">{item.account}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 pl-1">
                    <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight">{item.amount}</p>
                    <span className={`text-[7.5px] font-bold leading-tight block ${item.statusType === 'success' ? 'text-[#1E4841]' : 'text-[#FF5252]'}`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Transfer Form Card (Stretches flex-1 to match Left Column height) */}
          <div className="bg-white rounded-[18px] p-4.5 pb-6 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between flex-1">
            
            <div className="flex flex-col flex-1 justify-between">
              
              {/* Card Header & Local/International Tab Toggle */}
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <h3 className="font-bold text-[#1E4841] text-xs">Transfer Form</h3>
                  <MoreHorizontal size={13} className="text-[#999] cursor-pointer" />
                </div>

                {/* Light Green Inner Form Container with Comfortable Padding */}
                <div className="bg-[#EFF4E8] rounded-[16px] p-3.5 flex flex-col gap-3 border border-[#E5EBDD]">
                  
                  {/* Local / International Tab Toggle */}
                  <div className="bg-[#E2EAD9] p-0.5 rounded-[10px] grid grid-cols-2 gap-0.5">
                    <button
                      onClick={() => setSelectedTab('local')}
                      className={`py-1.5 text-[10.5px] font-bold rounded-[8px] transition-all cursor-pointer text-center ${
                        selectedTab === 'local' 
                          ? 'bg-[#1E4841] text-white shadow-2xs' 
                          : 'text-[#555] hover:text-[#1E4841]'
                      }`}
                    >
                      Local
                    </button>
                    <button
                      onClick={() => setSelectedTab('international')}
                      className={`py-1.5 text-[10.5px] font-bold rounded-[8px] transition-all cursor-pointer text-center ${
                        selectedTab === 'international' 
                          ? 'bg-[#1E4841] text-white shadow-2xs' 
                          : 'text-[#555] hover:text-[#1E4841]'
                      }`}
                    >
                      International
                    </button>
                  </div>

                  {/* Payment Account Cards (Mastercard vs Visa Side-by-Side) */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Payment Account</label>
                    <div className="grid grid-cols-2 gap-2.5">
                      {/* Mastercard (Dark Green) */}
                      <div 
                        onClick={() => setSelectedCard('mastercard')}
                        className={`p-2.5 rounded-[14px] cursor-pointer transition-all border ${
                          selectedCard === 'mastercard' 
                            ? 'bg-[#1E4841] text-white border-[#1E4841] shadow-2xs' 
                            : 'bg-white text-[#1E4841] border-[#EAEFE0] hover:border-[#BBF49C]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center shrink-0">
                            <div className="grid grid-cols-2 gap-[2px]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#BBF49C]"></span>
                              <span className="w-1.5 h-1.5 rounded-full bg-white/80"></span>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[8px] opacity-75 truncate">Elite Traveler Mastercard</p>
                            <p className="text-[12px] font-bold leading-none mt-0.5">$643,000</p>
                            <p className="text-[7.5px] opacity-60 mt-0.5 flex items-center gap-0.5 truncate">
                              5389 9955 7766 3321 <Copy size={7.5} />
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Visa (Light White Card) */}
                      <div 
                        onClick={() => setSelectedCard('visa')}
                        className={`p-2.5 rounded-[14px] cursor-pointer transition-all border ${
                          selectedCard === 'visa' 
                            ? 'bg-[#1E4841] text-white border-[#1E4841] shadow-2xs' 
                            : 'bg-white text-[#1E4841] border-[#EAEFE0] hover:border-[#BBF49C]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-md bg-[#F4F6F0] flex items-center justify-center font-extrabold text-[8.5px] text-[#1E4841] shrink-0">
                            VISA
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[8px] text-[#888] truncate">Platinum Plus Visa</p>
                            <p className="text-[12px] font-bold leading-none mt-0.5 text-[#1E4841]">$415,000</p>
                            <p className="text-[7.5px] text-[#888] mt-0.5 flex items-center gap-0.5 truncate">
                              4532 8723 0045 9967 <Copy size={7.5} />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Form Inputs (Select Recipient, Amount, Transfer Method, Note) */}
                  <div className="flex flex-col gap-2">
                    {/* Select Recipient */}
                    <div>
                      <label className="block text-[10px] font-bold text-[#1E4841] mb-0.5">Select Recipient</label>
                      <div className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0] flex items-center justify-between cursor-pointer">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-[8px] font-extrabold text-[#1E4841] bg-[#F4F6F0] px-1 py-0.2 rounded-xs">VISA</span>
                          <span className="font-semibold text-[#1E4841] truncate">{selectedRecipient.name} - {selectedRecipient.account}</span>
                        </div>
                        <ChevronDown size={12} className="text-[#999] shrink-0 ml-1" />
                      </div>
                    </div>

                    {/* Amount & Transfer Method */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[10px] font-bold text-[#1E4841] mb-0.5">Amount</label>
                        <div className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0]">
                          <input 
                            type="text" 
                            value={`$${amount}`}
                            onChange={(e) => setAmount(e.target.value.replace('$', ''))}
                            className="w-full font-bold text-[#1E4841] focus:outline-none bg-transparent"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#1E4841] mb-0.5">Transfer Method</label>
                        <div className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0] flex items-center justify-between cursor-pointer">
                          <span className="font-semibold text-[#1E4841] truncate">{transferMethod}</span>
                          <ChevronDown size={12} className="text-[#999] shrink-0" />
                        </div>
                      </div>
                    </div>

                    {/* Note Field */}
                    <div>
                      <label className="block text-[10px] font-bold text-[#1E4841] mb-0.5">Note</label>
                      <div className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0]">
                        <input 
                          type="text" 
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                          className="w-full text-[#666] font-medium focus:outline-none bg-transparent"
                        />
                      </div>
                    </div>

                  </div>

                </div>
              </div>

              {/* Bottom Action Buttons (Cancel & Send Money) */}
              <div className="flex justify-end items-center gap-2.5 pt-3.5 mt-2 border-t border-[#F0F4E8]">
                <button className="px-4 py-2 text-[11px] font-semibold text-[#555] hover:text-[#1E4841] transition-colors cursor-pointer">
                  Cancel
                </button>
                <button className="px-5 py-2 bg-[#1E4841] text-white font-bold text-[11px] rounded-[12px] hover:bg-[#15342F] transition-colors shadow-2xs cursor-pointer">
                  Send Money
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default TransferContent;
