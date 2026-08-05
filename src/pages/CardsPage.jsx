import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  Plus, 
  ChevronDown, 
  ArrowUpDown, 
  MoreHorizontal,
  Send,
  CreditCard,
  PlusSquare,
  BookOpen,
  Tv,
  Headphones,
  Utensils,
  Zap,
  Copy,
  X
} from 'lucide-react';

const cardsData = [
  {
    id: 'visa_platinum',
    title: 'Platinum Plus Visa',
    brand: 'VISA',
    type: 'Debit',
    balance: '$415,000',
    number: '4532 8723 0045 9967',
    maskedNumber: '**** **** **** 9967',
    expiry: '12/29',
    cvv: '313',
    status: 'Active',
    bg: 'bg-white border-[#E5EBDD] text-[#1E4841]',
    textColor: 'text-[#1E4841]',
    spent: 3200,
    limit: 10000
  },
  {
    id: 'mastercard_freedom',
    title: 'Freedom Unlimited Mastercard',
    brand: 'MASTERCARD',
    type: 'Credit',
    balance: '$532,000',
    number: '5582 5574 8376 5487',
    maskedNumber: '**** **** **** 5487',
    expiry: '05/25',
    cvv: '411',
    status: 'Active',
    bg: 'bg-[#1E4841] border-[#1E4841] text-white',
    textColor: 'text-white',
    spent: 4500,
    limit: 10000
  },
  {
    id: 'mastercard_elite',
    title: 'Elite Traveler Mastercard',
    brand: 'MASTERCARD',
    type: 'Credit',
    balance: '$430,000',
    number: '5241 9823 4410 3321',
    maskedNumber: '**** **** **** 3321',
    expiry: '08/29',
    cvv: '672',
    status: 'Active',
    bg: 'bg-[#F4F6F0] border-[#E5EBDD] text-[#1E4841]',
    textColor: 'text-[#1E4841]',
    spent: 1800,
    limit: 8000
  }
];

const cashflowMonthsData = [
  { month: 'Mar', income: 5500, expense: 4200 },
  { month: 'Apr', income: 6800, expense: 4800 },
  { month: 'May', income: 8000, expense: 6000, active: true },
  { month: 'Jun', income: 9200, expense: 7100 },
  { month: 'Jul', income: 6400, expense: 4500 },
  { month: 'Aug', income: 7500, expense: 5200 }
];

const cardTransactionsData = [
  { id: 1, name: 'Book Royalties', category: 'Income', icon: BookOpen, txId: '4567890139', date: '2028-09-25', time: '11:00 AM', amount: '+$400.00', isPositive: true, note: 'Royalties from published book', status: 'Completed' },
  { id: 2, name: 'Comcast Bill Payment', category: 'Utilities', icon: Tv, txId: '4567890123', date: '2028-09-24', time: '10:30 AM', amount: '-$150.00', isPositive: false, note: 'Monthly internet and TV bill', status: 'Completed' },
  { id: 3, name: 'Consulting Fee', category: 'Services', icon: Headphones, txId: '4567890140', date: '2028-09-24', time: '02:00 PM', amount: '+$1,500.00', isPositive: true, note: 'Payment for consulting services', status: 'Completed' },
  { id: 4, name: 'Amazon Purchase', category: 'Food & Dining', icon: Utensils, txId: '4567890124', date: '2028-09-23', time: '03:45 PM', amount: '-$80.95', isPositive: false, note: 'Purchased kitchen appliances', status: 'Completed' },
  { id: 5, name: 'Gym Membership', category: 'Healthcare', icon: Plus, txId: '4567890125', date: '2028-09-22', time: '07:00 AM', amount: '-$45.00', isPositive: false, note: 'Monthly gym fee for health', status: 'Completed' },
  { id: 6, name: 'Electricity Bill', category: 'Utilities', icon: Zap, txId: '4567890128', date: '2028-09-19', time: '08:20 AM', amount: '-$70.00', isPositive: false, note: 'Home electricity bill', status: 'Pending' }
];

const CardsPage = () => {
  const [selectedCardId, setSelectedCardId] = useState('mastercard_freedom');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredMonth, setHoveredMonth] = useState('May');
  const [copiedNumber, setCopiedNumber] = useState(false);
  const [showAddCardModal, setShowAddCardModal] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

  const activeCard = cardsData.find(c => c.id === selectedCardId) || cardsData[1];
  const spentPercent = Math.round((activeCard.spent / activeCard.limit) * 100);

  const handleCopyCardNumber = () => {
    navigator.clipboard.writeText(activeCard.number);
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
      setSelectAll(false);
    } else {
      setSelectedRows(cardTransactionsData.map(t => t.id));
      setSelectAll(true);
    }
  };

  const handleRowCheck = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(r => r !== id));
      setSelectAll(false);
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-3">
      
      {/* Top Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-lg font-bold text-[#1E4841]">Cards</h1>

        <div className="flex items-center gap-3">
          {/* Search Placeholder Input */}
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search placeholder" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#F4F6F0] rounded-full py-1.5 pl-3.5 pr-8 w-56 text-[10.5px] focus:outline-none placeholder:text-[#888] border-none font-medium"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]" size={12} />
          </div>

          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5">
              <MessageSquare size={13} />
            </div>
            <div className="w-7 h-7 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5 relative">
              <Bell size={13} />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#FF5252] rounded-full"></span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 cursor-pointer pl-1">
            <span className="font-semibold text-[11.5px] text-[#1E4841]">Andrew Forbist</span>
            <div className="w-7 h-7 rounded-full bg-[#BBF49C] shrink-0"></div>
          </div>
        </div>
      </header>

      {/* Main Grid Layout (Left Panel: col-span-3, Right Main Area: col-span-9) */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch flex-1 min-h-0">
        
        {/* COLUMN 1: "My Cards" Stack Panel (Left col-span-3) */}
        <div className="col-span-3 bg-[#EFF4E8] rounded-[20px] p-3.5 border border-[#E5EBDD] shadow-2xs flex flex-col justify-between h-full">
          
          <div>
            {/* Column Header */}
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xs font-bold text-[#1E4841]">My Cards</h2>
              <button 
                onClick={() => setShowAddCardModal(true)}
                className="text-[10px] font-bold text-[#1E4841] hover:opacity-80 flex items-center gap-0.5 cursor-pointer"
              >
                <Plus size={11} />
                <span>Add</span>
              </button>
            </div>

            {/* Vertical Cards Stack with clean vertical gaps */}
            <div className="flex flex-col gap-3.5">
              {cardsData.map((card) => {
                const isSelected = selectedCardId === card.id;
                return (
                  <div 
                    key={card.id}
                    onClick={() => setSelectedCardId(card.id)}
                    className={`rounded-[18px] p-3.5 cursor-pointer transition-all border relative overflow-hidden shadow-2xs ${card.bg} ${
                      isSelected ? 'ring-2 ring-[#BBF49C] scale-[1.01]' : 'hover:border-[#BBF49C]'
                    }`}
                  >
                    {/* Top Row: Card Title & Brand Logo */}
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[9px] font-medium opacity-80 max-w-[70%] truncate">{card.title}</span>
                      {card.brand === 'VISA' ? (
                        <span className="text-[8.5px] font-extrabold tracking-wider opacity-90">VISA</span>
                      ) : (
                        <div className="grid grid-cols-2 gap-[1px]">
                          <span className="w-2 h-2 rounded-full bg-[#BBF49C]"></span>
                          <span className="w-2 h-2 rounded-full bg-white/80"></span>
                        </div>
                      )}
                    </div>

                    {/* Balance & Type */}
                    <div className="mb-3">
                      <h3 className="text-base font-extrabold leading-none tracking-tight">{card.balance}</h3>
                      <p className="text-[8px] opacity-75 mt-0.5 font-medium">{card.type}</p>
                    </div>

                    {/* Bottom Row: Card Number, Expiry, CVV */}
                    <div className="flex justify-between items-end text-[7.5px] opacity-80 font-mono pt-1 border-t border-current/10">
                      <div>
                        <p className="text-[6.5px] opacity-60 uppercase font-sans">CARD NUMBER</p>
                        <p className="font-semibold">{card.maskedNumber}</p>
                      </div>
                      <div>
                        <p className="text-[6.5px] opacity-60 uppercase font-sans">EXP</p>
                        <p className="font-semibold">{card.expiry}</p>
                      </div>
                      <div>
                        <p className="text-[6.5px] opacity-60 uppercase font-sans">CVV</p>
                        <p className="font-semibold">{card.cvv}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* RIGHT MAIN AREA (col-span-9: Top Row [Middle Actions/Details/Limits + Cashflow Chart] & Bottom Row [Transactions Table]) */}
        <div className="col-span-9 flex flex-col gap-3.5 h-full">
          
          {/* TOP ROW GRID (Middle Column col-span-4 & Cashflow Chart col-span-5) */}
          <div className="grid grid-cols-9 gap-3.5 items-stretch shrink-0">
            
            {/* MIDDLE COLUMN (col-span-4): Actions, Details & Compact Spending Limits */}
            <div className="col-span-4 flex flex-col gap-3.5 justify-between">
              
              {/* Quick Actions Container */}
              <div className="bg-[#EFF4E8] rounded-[20px] p-2.5 border border-[#E5EBDD] shadow-2xs grid grid-cols-3 gap-2.5 shrink-0">
                {[
                  { id: 'topup', label: 'Top Up', icon: PlusSquare },
                  { id: 'transfer', label: 'Transfer', icon: Send },
                  { id: 'payment', label: 'Payment', icon: CreditCard }
                ].map(action => (
                  <button 
                    key={action.id}
                    className="bg-white rounded-[16px] p-2.5 flex flex-col items-center gap-1.5 border border-[#EAEFE0] hover:border-[#BBF49C] hover:bg-[#EBF3EB] transition-all cursor-pointer shadow-2xs group"
                  >
                    <div className="w-7.5 h-7.5 rounded-full bg-[#EBF4EC] group-hover:bg-[#BBF49C] flex items-center justify-center text-[#1E4841] transition-colors">
                      <action.icon size={13} />
                    </div>
                    <span className="text-[9.5px] font-bold text-[#1E4841]">{action.label}</span>
                  </button>
                ))}
              </div>

              {/* Selected Card Details Box */}
              <div className="bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs shrink-0 flex flex-col gap-2.5">
                <div>
                  <p className="text-[8px] font-semibold text-[#888] uppercase tracking-wider">CARD NUMBER</p>
                  <div className="flex items-center justify-between mt-0.5">
                    <p className="text-[12.5px] font-mono font-bold text-[#1E4841] tracking-wider">{activeCard.number}</p>
                    <button 
                      onClick={handleCopyCardNumber} 
                      className="text-[#888] hover:text-[#1E4841] cursor-pointer p-0.5"
                      title="Copy Card Number"
                    >
                      {copiedNumber ? <span className="text-[#1E4841] text-[8px] font-bold">Copied!</span> : <Copy size={12} />}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#F0F4E8]">
                  <div>
                    <p className="text-[8px] text-[#888] uppercase font-semibold tracking-wider">EXPIRY DATE</p>
                    <p className="text-[10.5px] font-bold text-[#1E4841] mt-0.5">{activeCard.expiry}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-[#888] uppercase font-semibold tracking-wider">CVC</p>
                    <p className="text-[10.5px] font-bold text-[#1E4841] mt-0.5">{activeCard.cvv}</p>
                  </div>
                  <div>
                    <p className="text-[8px] text-[#888] uppercase font-semibold tracking-wider mb-0.5">STATUS</p>
                    <span className="bg-[#1E4841] text-white text-[8px] font-bold px-2.5 py-0.5 rounded-full inline-block">
                      {activeCard.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact Spending Limits Box (No Empty Space Below!) */}
              <div className="bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs shrink-0">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-bold text-[#1E4841]">Spending Limits</h3>
                  <MoreHorizontal size={13} className="text-[#999] cursor-pointer" />
                </div>

                {/* Progress Bar Dual-Color */}
                <div className="w-full bg-[#BBF49C] h-3 rounded-full overflow-hidden flex mb-2 border border-[#EAEFE0]">
                  <div 
                    className="bg-[#1E4841] h-full rounded-full transition-all duration-500" 
                    style={{ width: `${spentPercent}%` }}
                  ></div>
                  <div 
                    className="bg-[#BBF49C] h-full rounded-r-full transition-all duration-500" 
                    style={{ width: `${100 - spentPercent}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-[#666] font-medium">
                    <strong className="text-[#1E4841] font-bold">${activeCard.spent.toLocaleString()}.00</strong> spent of ${activeCard.limit.toLocaleString()}.00
                  </span>
                  <span className="font-extrabold text-[#1E4841]">{spentPercent}%</span>
                </div>
              </div>

            </div>

            {/* RIGHT SUB-COLUMN (col-span-5): Cashflow Chart */}
            <div className="col-span-5 bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between relative min-h-[230px]">
              
              {/* Header Row */}
              <div className="flex justify-between items-center mb-2 shrink-0">
                <h3 className="text-xs font-bold text-[#1E4841]">Cashflow</h3>
                <button className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-full py-0.5 px-3 text-[9.5px] font-semibold text-[#1E4841] flex items-center gap-1 cursor-pointer hover:border-[#BBF49C]">
                  <span>Last 6 Months</span>
                  <ChevronDown size={10} className="text-[#888]" />
                </button>
              </div>

              {/* Sub-Legend Row */}
              <div className="flex items-center gap-4 text-[9.5px] font-medium text-[#666] mb-1 shrink-0">
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#BBF49C] inline-block"></span> Income
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#1E4841] inline-block"></span> Expense
                </span>
              </div>

              {/* Chart Main Display Box */}
              <div className="w-full flex-1 flex items-end justify-between pt-5 pb-1 px-4 relative min-h-[170px]">
                
                {/* 0 Baseline Line exactly at 50% */}
                <div className="absolute top-[50%] left-0 right-0 border-b border-[#EAEFE0] z-0"></div>

                {/* Y-Axis Guidelines (-10K, -5K, 0, 5K, 10K) */}
                <div className="absolute inset-0 flex flex-col justify-between text-[7.5px] text-[#A0A0A0] pointer-events-none pr-1 py-1 z-0 font-medium">
                  <div className="border-b border-dashed border-[#F0F4E8] w-full flex justify-between"><span>10K</span></div>
                  <div className="border-b border-dashed border-[#F0F4E8] w-full flex justify-between"><span>5K</span></div>
                  <div className="w-full flex justify-between font-bold text-[#888]"><span>0</span></div>
                  <div className="border-b border-dashed border-[#F0F4E8] w-full flex justify-between"><span>-5K</span></div>
                  <div className="w-full flex justify-between"><span>10K</span></div>
                </div>

                {/* Dynamic Animated Tooltip Card (Exact match to target design image) */}
                {(() => {
                  const monthIndex = cashflowMonthsData.findIndex(m => m.month === hoveredMonth);
                  const currentData = cashflowMonthsData[monthIndex >= 0 ? monthIndex : 2];
                  const leftPos = Math.min(Math.max((monthIndex / 6) * 82 + 5, 5), 66);

                  return (
                    <div 
                      className="absolute top-1 bg-white/95 border border-[#EAEFE0] shadow-md rounded-[12px] p-2.5 text-[9px] z-30 font-sans backdrop-blur-xs transition-all duration-300 ease-out pointer-events-none transform -translate-x-2"
                      style={{ left: `${leftPos}%` }}
                    >
                      <p className="font-semibold text-[#888] border-b border-[#F0F4E8] pb-1 mb-1.5 text-[8.5px]">
                        {currentData.month} 2028
                      </p>
                      <div className="flex items-center justify-between gap-4 text-[#1E4841] font-bold">
                        <span className="flex items-center gap-1.5 text-[#666] font-medium"><span className="w-2 h-2 rounded-xs bg-[#BBF49C]"></span> Income</span>
                        <span className="text-[10px] font-extrabold">${currentData.income.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4 text-[#1E4841] font-bold mt-1">
                        <span className="flex items-center gap-1.5 text-[#666] font-medium"><span className="w-2 h-2 rounded-xs bg-[#1E4841]"></span> Expense</span>
                        <span className="text-[10px] font-extrabold">${currentData.expense.toLocaleString()}</span>
                      </div>
                    </div>
                  );
                })()}

                {/* Month Bar Columns */}
                {cashflowMonthsData.map((item) => {
                  const isHovered = hoveredMonth === item.month;
                  const incPx = Math.round((item.income / 10000) * 55);
                  const expPx = Math.round((item.expense / 10000) * 45);

                  return (
                    <div 
                      key={item.month}
                      onMouseEnter={() => setHoveredMonth(item.month)}
                      className="flex flex-col items-center justify-between group cursor-pointer flex-1 h-full z-10 relative"
                    >
                      {/* Bars Container relative anchor for absolute 50% positioning */}
                      <div className="w-full flex-1 relative flex items-center justify-center">
                        
                        {/* Income Bar (Light Green) - Anchored at bottom 50% (grows upwards from 0 baseline) */}
                        <div 
                          className={`w-9 md:w-10 rounded-t-[3px] absolute bottom-[50%] transition-all duration-300 ${
                            isHovered 
                              ? 'bg-[#BBF49C] shadow-xs' 
                              : 'bg-[#BBF49C]/25 border-t-2 border-[#BBF49C]'
                          }`}
                          style={{ height: `${incPx}px` }}
                        ></div>

                        {/* Expense Bar (Dark Green) - Anchored at top 50% (grows downwards from 0 baseline) */}
                        <div 
                          className={`w-9 md:w-10 rounded-b-[3px] absolute top-[50%] transition-all duration-300 ${
                            isHovered 
                              ? 'bg-[#1E4841] shadow-xs' 
                              : 'bg-gradient-to-b from-[#1E4841]/5 to-[#1E4841]/20 border-b-2 border-[#1E4841]'
                          }`}
                          style={{ height: `${expPx}px` }}
                        ></div>

                      </div>

                      {/* Month Label */}
                      <span className={`text-[9px] font-bold transition-all duration-200 shrink-0 pt-1 ${
                        isHovered ? 'text-[#1E4841] scale-110' : 'text-[#777]'
                      }`}>
                        {item.month}
                      </span>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

          {/* BOTTOM ROW: Full-Width Card Transactions Table (Placed directly below Spending Limits & Cashflow Chart spanning col-span-9!) */}
          <div className="bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex-1 flex flex-col justify-between min-h-0">
            
            <div className="flex justify-between items-center mb-2.5">
              <h3 className="text-xs font-bold text-[#1E4841]">Transactions</h3>
              <button className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-full py-0.5 px-3 text-[9.5px] font-semibold text-[#1E4841] flex items-center gap-1 cursor-pointer">
                <span>This Month</span>
                <ChevronDown size={10} className="text-[#888]" />
              </button>
            </div>

            {/* Full Width Table Area (Spacious & Clean Layout) */}
            <div className="w-full overflow-x-hidden flex-1">
              <table className="w-full text-left border-collapse table-auto align-middle">
                
                <thead>
                  <tr className="bg-[#EBF3EB] text-[9.5px] font-bold text-[#1E4841] rounded-[8px]">
                    <th className="w-[3%] py-2.5 pl-3 text-center rounded-l-[8px] align-middle">
                      <input 
                        type="checkbox" 
                        checked={selectAll}
                        onChange={handleSelectAll}
                        className="w-3.5 h-3.5 rounded border-[#CCC] text-[#1E4841] focus:ring-0 cursor-pointer accent-[#1E4841]"
                      />
                    </th>
                    <th className="w-[26%] py-2.5 px-2 align-middle">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Transaction Name</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[16%] py-2.5 px-2 align-middle">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Transaction ID</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[18%] py-2.5 px-2 align-middle">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Date & Time</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[12%] py-2.5 px-2 align-middle">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Amount</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[17%] py-2.5 px-2 align-middle">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Note</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[8%] py-2.5 pr-3 text-right rounded-r-[8px] align-middle">
                      <div className="flex items-center justify-end gap-1 cursor-pointer">
                        <span>Status</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {cardTransactionsData.map((tx) => {
                    const IconComp = tx.icon;
                    const isChecked = selectedRows.includes(tx.id);
                    return (
                      <tr key={tx.id} className="border-b border-[#F0F4E8]/80 last:border-none hover:bg-[#F9FBF8] transition-colors">
                        <td className="w-[3%] py-2.5 pl-3 text-center align-middle">
                          <input 
                            type="checkbox" 
                            checked={isChecked}
                            onChange={() => handleRowCheck(tx.id)}
                            className="w-3.5 h-3.5 rounded border-[#CCC] text-[#1E4841] focus:ring-0 cursor-pointer accent-[#1E4841]"
                          />
                        </td>
                        <td className="w-[26%] py-2.5 px-2 align-middle overflow-hidden">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-6 h-6 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
                              <IconComp size={11} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[10px] font-bold text-[#1E4841] leading-tight truncate">{tx.name}</p>
                              <p className="text-[8px] text-[#888] font-medium leading-tight truncate">{tx.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="w-[16%] py-2.5 px-2 align-middle text-[9.5px] font-mono font-medium text-[#555] truncate">
                          {tx.txId}
                        </td>
                        <td className="w-[18%] py-2.5 px-2 align-middle overflow-hidden">
                          <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight truncate">{tx.date}</p>
                          <p className="text-[8px] text-[#888] leading-tight truncate">{tx.time}</p>
                        </td>
                        <td className={`w-[12%] py-2.5 px-2 align-middle text-[10px] font-bold truncate ${tx.isPositive ? 'text-[#1E4841]' : 'text-[#E54D4D]'}`}>
                          {tx.amount}
                        </td>
                        <td className="w-[17%] py-2.5 px-2 align-middle text-[9px] text-[#666] italic overflow-hidden text-ellipsis whitespace-nowrap truncate max-w-[140px]">
                          {tx.note}
                        </td>
                        <td className="w-[8%] py-2.5 pr-3 text-right align-middle shrink-0">
                          <span className={`px-2.5 py-0.5 rounded-full text-[8.5px] font-bold inline-block text-center whitespace-nowrap shadow-2xs ${
                            tx.status === 'Completed' ? 'bg-[#1E4841] text-white' : 'bg-[#BBF49C] text-[#1E4841]'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>

              </table>
            </div>

          </div>

        </div>

      </div>

      {/* Add Card Modal Dialog */}
      {showAddCardModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-[2000]">
          <div className="bg-white rounded-[20px] p-5 w-full max-w-md border border-[#EAEFE0] shadow-xl relative animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[#1E4841] text-sm">Add New Card</h3>
              <button 
                onClick={() => setShowAddCardModal(false)}
                className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:bg-black/5 cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setShowAddCardModal(false); }} className="flex flex-col gap-3">
              <div>
                <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Card Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Sapphire Preferred Visa"
                  className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Card Number</label>
                <input 
                  type="text" 
                  required
                  placeholder="4532 **** **** 1234"
                  className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Expiry Date</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY"
                    className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#1E4841] mb-1">CVV / CVC</label>
                  <input 
                    type="text" 
                    placeholder="123"
                    className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end items-center gap-2 pt-2 mt-2 border-t border-[#F0F4E8]">
                <button 
                  type="button"
                  onClick={() => setShowAddCardModal(false)}
                  className="px-4 py-1.5 text-xs font-semibold text-[#666] hover:text-[#1E4841] cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-[#1E4841] text-white font-bold text-xs rounded-[10px] hover:bg-[#15342F] shadow-2xs cursor-pointer"
                >
                  Save Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </main>
  );
};

export default CardsPage;
