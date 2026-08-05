import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  Download, 
  ChevronDown, 
  ArrowUpDown, 
  Calendar,
  DollarSign,
  TrendingUp,
  Tv,
  Utensils,
  Plus,
  Home,
  Umbrella,
  Zap,
  Plane,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const initialTransactions = [
  { id: 1, name: 'Bonus Payment', category: 'Income', icon: DollarSign, cardType: 'VISA', cardName: 'Platinum Plus Visa', txId: '4567890135', date: '2024-09-25', time: '11:00 AM', amount: '+$500.00', isPositive: true, note: 'Annual performance bonus', status: 'Completed' },
  { id: 2, name: 'Stock Dividends', category: 'Investments', icon: TrendingUp, cardType: 'MASTERCARD', cardName: 'Freedom Unlimited Mastercard', txId: '4567890136', date: '2024-09-24', time: '09:00 AM', amount: '+$300.00', isPositive: true, note: 'Quarterly stock dividend', status: 'Completed' },
  { id: 3, name: 'Comcast Bill Payment', category: 'Utilities', icon: Tv, cardType: 'VISA', cardName: 'Platinum Plus Visa', txId: '4567890123', date: '2024-09-24', time: '10:30 AM', amount: '-$150.00', isPositive: false, note: 'Monthly internet and TV bill', status: 'Completed' },
  { id: 4, name: 'Freelance Project', category: 'Income', icon: DollarSign, cardType: 'VISA', cardName: 'Platinum Plus Visa', txId: '4567890137', date: '2024-09-23', time: '01:30 PM', amount: '+$1,200.00', isPositive: true, note: 'Payment for freelance design work', status: 'Completed' },
  { id: 5, name: 'Amazon Purchase', category: 'Food & Dining', icon: Utensils, cardType: 'MASTERCARD', cardName: 'Freedom Unlimited Mastercard', txId: '4567890124', date: '2024-09-23', time: '03:45 PM', amount: '-$80.95', isPositive: false, note: 'Purchased kitchen appliances', status: 'Completed' },
  { id: 6, name: 'Gym Membership', category: 'Healthcare', icon: Plus, cardType: 'VISA', cardName: 'Platinum Plus Visa', txId: '567890123', date: '2024-09-22', time: '07:00 AM', amount: '-$45.00', isPositive: false, note: 'Monthly gym fee for health', status: 'Pending' },
  { id: 7, name: 'Rental Income', category: 'Real Estate', icon: Home, cardType: 'MASTERCARD', cardName: 'Freedom Unlimited Mastercard', txId: '4567890138', date: '2024-09-22', time: '08:00 AM', amount: '+$2,500.00', isPositive: true, note: 'Monthly rent from property', status: 'Completed' },
  { id: 8, name: 'State Farm Insurance', category: 'Investments', icon: Umbrella, cardType: 'MASTERCARD', cardName: 'Freedom Unlimited Mastercard', txId: '4567890126', date: '2024-09-21', time: '02:15 PM', amount: '-$125.00', isPositive: false, note: 'Car insurance premium investment', status: 'Completed' },
  { id: 9, name: 'Verizon Bill', category: 'Utilities', icon: Home, cardType: 'VISA', cardName: 'Platinum Plus Visa', txId: '4567890127', date: '2024-09-20', time: '11:00 AM', amount: '-$60.00', isPositive: false, note: 'Mobile phone bill', status: 'Pending' },
  { id: 10, name: 'Electricity Bill', category: 'Utilities', icon: Zap, cardType: 'MASTERCARD', cardName: 'Freedom Unlimited Mastercard', txId: '4567890128', date: '2024-09-19', time: '08:20 AM', amount: '-$70.00', isPositive: false, note: 'Home electricity bill', status: 'Completed' },
  { id: 11, name: 'Netflix Subscription', category: 'Entertainment', icon: Plus, cardType: 'VISA', cardName: 'Platinum Plus Visa', txId: '4567890129', date: '2024-09-18', time: '05:45 PM', amount: '-$17.99', isPositive: false, note: 'Monthly entertainment subscription', status: 'Completed' },
  { id: 12, name: 'Flight Booking', category: 'Investments', icon: Plane, cardType: 'MASTERCARD', cardName: 'Elite Traveler Mastercard', txId: '4567890130', date: '2024-09-17', time: '09:30 AM', amount: '-$350.00', isPositive: false, note: 'Business trip expense', status: 'Pending' },
];

const TransactionsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Category');
  const [selectedAccount, setSelectedAccount] = useState('All Account');
  const [selectedDateRange] = useState('1-30 September 2028');
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(12);

  const filteredTransactions = initialTransactions.filter(tx => {
    const matchesSearch = tx.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tx.note.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.txId.includes(searchQuery);
    const matchesCategory = selectedCategory === 'All Category' || tx.category === selectedCategory;
    const matchesAccount = selectedAccount === 'All Account' || tx.cardName.includes(selectedAccount);
    return matchesSearch && matchesCategory && matchesAccount;
  });

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
      setSelectAll(false);
    } else {
      setSelectedRows(filteredTransactions.map(t => t.id));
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

  const handleDownload = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "ID,Name,Category,Card,TxID,Date,Time,Amount,Note,Status\n" +
      filteredTransactions.map(e => `${e.id},"${e.name}","${e.category}","${e.cardName}",${e.txId},${e.date},${e.time},"${e.amount}","${e.note}",${e.status}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "transactions_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-3">
      
      {/* Page Top Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-lg font-bold text-[#1E4841]">Transactions</h1>

        <div className="flex items-center gap-2.5">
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

      {/* Filter & Control Bar Row */}
      <div className="flex flex-wrap justify-between items-center gap-2.5 shrink-0">
        
        {/* Left Filter Controls */}
        <div className="flex items-center gap-2.5 flex-wrap">
          
          {/* Search Transaction Input */}
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search transaction" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#F4F6F0] rounded-full py-1.5 pl-3.5 pr-8 w-56 text-[10.5px] focus:outline-none placeholder:text-[#888] border-none font-medium"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]" size={12} />
          </div>

          {/* All Category Dropdown */}
          <div className="relative">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="appearance-none bg-white border border-[#EAEFE0] rounded-full py-1.5 pl-3.5 pr-8 text-[10.5px] font-semibold text-[#1E4841] cursor-pointer focus:outline-none shadow-2xs"
            >
              <option value="All Category">All Category</option>
              <option value="Income">Income</option>
              <option value="Investments">Investments</option>
              <option value="Utilities">Utilities</option>
              <option value="Food & Dining">Food & Dining</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Real Estate">Real Estate</option>
              <option value="Entertainment">Entertainment</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none" size={11} />
          </div>

          {/* All Account Dropdown */}
          <div className="relative">
            <select 
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="appearance-none bg-white border border-[#EAEFE0] rounded-full py-1.5 pl-3.5 pr-8 text-[10.5px] font-semibold text-[#1E4841] cursor-pointer focus:outline-none shadow-2xs"
            >
              <option value="All Account">All Account</option>
              <option value="Visa">Platinum Plus Visa</option>
              <option value="Mastercard">Freedom Unlimited Mastercard</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] pointer-events-none" size={11} />
          </div>

        </div>

        {/* Right Date Picker & Download Button */}
        <div className="flex items-center gap-2.5">
          
          {/* Date Range Picker Dropdown */}
          <div className="relative flex items-center bg-white border border-[#EAEFE0] rounded-full py-1.5 px-3.5 text-[10.5px] font-semibold text-[#1E4841] shadow-2xs gap-1.5 cursor-pointer">
            <Calendar size={12} className="text-[#888]" />
            <span>{selectedDateRange}</span>
            <ChevronDown size={11} className="text-[#888]" />
          </div>

          {/* Download Action Button */}
          <button 
            onClick={handleDownload}
            className="bg-[#1E4841] text-white px-4 py-1.5 rounded-full text-[11px] font-bold shadow-2xs hover:bg-[#15342F] transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <Download size={12} />
            <span>Download</span>
          </button>

        </div>

      </div>

      {/* Main Transactions Data Table Card */}
      <div className="bg-white rounded-[18px] p-4 pr-5 md:pr-6 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between flex-1 min-h-0">
        
        <div className="w-full overflow-x-hidden flex-1">
          <table className="w-full text-left border-collapse table-auto align-middle">
            
            {/* Table Header */}
            <thead>
              <tr className="text-[9.5px] font-bold text-[#666] border-b border-[#F0F4E8] pb-2">
                <th className="w-[3%] py-2 pl-2 text-center align-middle">
                  <input 
                    type="checkbox" 
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="w-3.5 h-3.5 rounded border-[#CCC] text-[#1E4841] focus:ring-0 cursor-pointer accent-[#1E4841]"
                  />
                </th>
                <th className="w-[22%] py-2 px-1.5 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-[#1E4841]">
                    <span>Transaction Name</span> <ArrowUpDown size={10} className="text-[#999]" />
                  </div>
                </th>
                <th className="w-[18%] py-2 px-1.5 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-[#1E4841]">
                    <span>Account</span> <ArrowUpDown size={10} className="text-[#999]" />
                  </div>
                </th>
                <th className="w-[11%] py-2 px-1.5 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-[#1E4841]">
                    <span>Transaction ID</span> <ArrowUpDown size={10} className="text-[#999]" />
                  </div>
                </th>
                <th className="w-[12%] py-2 px-1.5 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-[#1E4841]">
                    <span>Date & Time</span> <ArrowUpDown size={10} className="text-[#999]" />
                  </div>
                </th>
                <th className="w-[11%] py-2 px-1.5 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-[#1E4841]">
                    <span>Amount</span> <ArrowUpDown size={10} className="text-[#999]" />
                  </div>
                </th>
                <th className="w-[15%] py-2 px-1.5 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-[#1E4841]">
                    <span>Note</span> <ArrowUpDown size={10} className="text-[#999]" />
                  </div>
                </th>
                <th className="w-[8%] py-2 pr-4 md:pr-5 text-right align-middle">
                  <div className="flex items-center justify-end gap-1 cursor-pointer hover:text-[#1E4841]">
                    <span>Status</span> <ArrowUpDown size={10} className="text-[#999]" />
                  </div>
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {filteredTransactions.map((tx) => {
                const IconComp = tx.icon;
                const isChecked = selectedRows.includes(tx.id);
                return (
                  <tr key={tx.id} className="border-b border-[#F0F4E8]/70 last:border-none hover:bg-[#F9FBF8] transition-colors">
                    
                    {/* Checkbox */}
                    <td className="w-[3%] py-2.5 pl-2 text-center align-middle">
                      <input 
                        type="checkbox" 
                        checked={isChecked}
                        onChange={() => handleRowCheck(tx.id)}
                        className="w-3.5 h-3.5 rounded border-[#CCC] text-[#1E4841] focus:ring-0 cursor-pointer accent-[#1E4841]"
                      />
                    </td>

                    {/* Transaction Name & Sub-Category */}
                    <td className="w-[22%] py-2.5 px-1.5 align-middle overflow-hidden">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
                          <IconComp size={11} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-bold text-[#1E4841] leading-tight truncate">{tx.name}</p>
                          <p className="text-[8px] text-[#888] font-medium leading-tight truncate">{tx.category}</p>
                        </div>
                      </div>
                    </td>

                    {/* Account Type Card */}
                    <td className="w-[18%] py-2.5 px-1.5 align-middle overflow-hidden">
                      <div className="flex items-center gap-1.5 min-w-0 max-w-[150px]">
                        {tx.cardType === 'VISA' ? (
                          <span className="text-[7.5px] font-extrabold text-[#1E4841] bg-[#F4F6F0] px-1 py-0.2 rounded-xs shrink-0">VISA</span>
                        ) : (
                          <div className="grid grid-cols-2 gap-[1px] w-3.5 h-3.5 bg-[#1E4841] rounded-xs items-center justify-center p-[2px] shrink-0">
                            <span className="w-1 h-1 rounded-full bg-[#BBF49C]"></span>
                            <span className="w-1 h-1 rounded-full bg-white"></span>
                          </div>
                        )}
                        <span className="text-[9.5px] font-semibold text-[#1E4841] truncate whitespace-nowrap overflow-hidden text-ellipsis">{tx.cardName}</span>
                      </div>
                    </td>

                    {/* Transaction ID */}
                    <td className="w-[11%] py-2.5 px-1.5 align-middle text-[9.5px] font-mono font-medium text-[#444] truncate whitespace-nowrap">
                      {tx.txId}
                    </td>

                    {/* Date & Time */}
                    <td className="w-[12%] py-2.5 px-1.5 align-middle overflow-hidden">
                      <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight truncate">{tx.date}</p>
                      <p className="text-[8px] text-[#888] font-medium leading-tight truncate">{tx.time}</p>
                    </td>

                    {/* Amount Color Coded */}
                    <td className={`w-[11%] py-2.5 px-1.5 align-middle text-[10px] font-bold truncate whitespace-nowrap ${tx.isPositive ? 'text-[#1E4841]' : 'text-[#E54D4D]'}`}>
                      {tx.amount}
                    </td>

                    {/* Note */}
                    <td className="w-[15%] py-2.5 px-1.5 align-middle text-[9px] text-[#666] italic overflow-hidden text-ellipsis whitespace-nowrap truncate max-w-[140px]">
                      {tx.note}
                    </td>

                    {/* Status Badge */}
                    <td className="w-[8%] py-2.5 pr-4 md:pr-5 text-right align-middle shrink-0">
                      <span className={`px-2.5 py-0.5 rounded-full text-[8.5px] font-bold inline-block text-center whitespace-nowrap shadow-2xs ${
                        tx.status === 'Completed' 
                          ? 'bg-[#1E4841] text-white' 
                          : 'bg-[#BBF49C] text-[#1E4841]'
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

        {/* Table Pagination Footer Bar */}
        <div className="flex justify-between items-center pt-3 mt-2 border-t border-[#F0F4E8] shrink-0 text-[10px] text-[#666]">
          
          {/* Entries Limit Selector */}
          <div className="flex items-center gap-1.5">
            <span>Showing</span>
            <select 
              value={entriesPerPage}
              onChange={(e) => setEntriesPerPage(Number(e.target.value))}
              className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-md py-0.5 px-2 text-[10px] font-bold text-[#1E4841] focus:outline-none cursor-pointer"
            >
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={50}>50</option>
            </select>
            <span>out of 512</span>
          </div>

          {/* Numbered Pagination Controls */}
          <div className="flex items-center gap-1 font-semibold">
            <button className="w-6 h-6 rounded-md bg-[#F4F6F0] flex items-center justify-center text-[#888] hover:bg-black/5 cursor-pointer">
              <ChevronLeft size={12} />
            </button>
            <button 
              onClick={() => setCurrentPage(1)}
              className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] cursor-pointer ${
                currentPage === 1 ? 'bg-[#1E4841] text-white font-bold' : 'bg-[#F4F6F0] text-[#666] hover:bg-black/5'
              }`}
            >
              1
            </button>
            <button 
              onClick={() => setCurrentPage(2)}
              className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] cursor-pointer ${
                currentPage === 2 ? 'bg-[#1E4841] text-white font-bold' : 'bg-[#F4F6F0] text-[#666] hover:bg-black/5'
              }`}
            >
              2
            </button>
            <button 
              onClick={() => setCurrentPage(3)}
              className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] cursor-pointer ${
                currentPage === 3 ? 'bg-[#1E4841] text-white font-bold' : 'bg-[#F4F6F0] text-[#666] hover:bg-black/5'
              }`}
            >
              3
            </button>
            <span className="px-1 text-[#888]">..</span>
            <button 
              onClick={() => setCurrentPage(16)}
              className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] cursor-pointer ${
                currentPage === 16 ? 'bg-[#1E4841] text-white font-bold' : 'bg-[#F4F6F0] text-[#666] hover:bg-black/5'
              }`}
            >
              16
            </button>
            <button className="w-6 h-6 rounded-md bg-[#F4F6F0] flex items-center justify-center text-[#888] hover:bg-black/5 cursor-pointer">
              <ChevronRight size={12} />
            </button>
          </div>

        </div>

      </div>

    </main>
  );
};

export default TransactionsPage;
