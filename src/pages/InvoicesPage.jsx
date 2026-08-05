import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  Plus, 
  SlidersHorizontal, 
  ChevronDown, 
  ArrowUpDown, 
  MoreHorizontal,
  FileText,
  CheckCircle2,
  AlertCircle,
  Home,
  Activity,
  Tv,
  Zap,
  CreditCard,
  Car,
  GraduationCap,
  Smartphone,
  RefreshCw,
  Luggage,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  X
} from 'lucide-react';

const initialInvoices = [
  { id: 1, name: 'Monthly Rent Payment', icon: Home, invoiceId: 'INV-281005-001', amount: '$1,200', date: 'October 01, 2028 - 08:30 AM', status: 'Pending' },
  { id: 2, name: 'Gym Membership Renewal', icon: Activity, invoiceId: 'INV-281005-002', amount: '$600', date: 'October 05, 2028 - 09:45 AM', status: 'Overdue' },
  { id: 3, name: 'Cable and Internet Service', icon: Tv, invoiceId: 'INV-281005-003', amount: '$150', date: 'October 10, 2028 - 07:25 AM', status: 'Paid' },
  { id: 4, name: 'Electric Bill', icon: Zap, invoiceId: 'INV-281005-004', amount: '$90', date: 'October 15, 2028 - 01:15 PM', status: 'Pending' },
  { id: 5, name: 'Credit Card Bill', icon: CreditCard, invoiceId: 'INV-281005-005', amount: '$450', date: 'October 20, 2028 - 09:00 AM', status: 'Paid' },
  { id: 6, name: 'Car Insurance Premium', icon: Car, invoiceId: 'INV-281005-006', amount: '$220', date: 'October 25, 2028 - 10:30 AM', status: 'Unpaid' },
  { id: 7, name: 'Online Learning Subscription', icon: GraduationCap, invoiceId: 'INV-281005-007', amount: '$300', date: 'November 01, 2028 - 12:10 PM', status: 'Overdue' },
  { id: 8, name: 'Mobile Phone Service', icon: Smartphone, invoiceId: 'INV-281005-008', amount: '$85', date: 'November 05, 2028 - 02:40 PM', status: 'Unpaid' },
  { id: 9, name: 'Annual Software Subscription', icon: RefreshCw, invoiceId: 'INV-281005-009', amount: '$120', date: 'November 10, 2028 - 08:30 AM', status: 'Paid' },
  { id: 10, name: 'Health Insurance Premium', icon: Activity, invoiceId: 'INV-281005-010', amount: '$320', date: 'November 15, 2028 - 11:30 AM', status: 'Unpaid' },
  { id: 11, name: 'Holiday Travel Booking', icon: Luggage, invoiceId: 'INV-281005-011', amount: '$2,500', date: 'November 20, 2028 - 05:30 PM', status: 'Pending' }
];

const InvoicesPage = () => {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(11);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newInvoice, setNewInvoice] = useState({ name: '', amount: '', status: 'Pending' });

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          inv.invoiceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          inv.amount.includes(searchQuery);
    const matchesTab = activeTab === 'All' || inv.status.toLowerCase() === activeTab.toLowerCase();
    return matchesSearch && matchesTab;
  });

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows([]);
      setSelectAll(false);
    } else {
      setSelectedRows(filteredInvoices.map(i => i.id));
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

  const handleAddInvoiceSubmit = (e) => {
    e.preventDefault();
    if (!newInvoice.name || !newInvoice.amount) return;
    const createdInv = {
      id: invoices.length + 1,
      name: newInvoice.name,
      icon: FileText,
      invoiceId: `INV-281005-0${invoices.length + 1}`,
      amount: newInvoice.amount.startsWith('$') ? newInvoice.amount : `$${newInvoice.amount}`,
      date: 'November 25, 2028 - 10:00 AM',
      status: newInvoice.status
    };
    setInvoices([createdInv, ...invoices]);
    setShowAddModal(false);
    setNewInvoice({ name: '', amount: '', status: 'Pending' });
  };

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-3">
      
      {/* Page Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-lg font-bold text-[#1E4841]">Invoices</h1>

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

      {/* KPI Summary Cards Grid (3 Cards Side-by-Side) */}
      <div className="grid grid-cols-3 gap-3.5 shrink-0">
        
        {/* Card 1: Total Invoices */}
        <div className="bg-[#F8FAF6] rounded-[16px] p-3.5 border border-[#EAEFE0] flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
              <FileText size={16} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-[#666]">Total Invoices</p>
              <h2 className="text-base font-extrabold text-[#1E4841] leading-tight">$138,500</h2>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#BBF49C] text-[#1E4841]">
              <TrendingUp size={10} /> 8.20%
            </span>
            <p className="text-[8px] text-[#888] mt-1 leading-none">vs last month <span className="font-semibold text-[#555]">$128,000</span></p>
          </div>
        </div>

        {/* Card 2: Paid Invoices */}
        <div className="bg-[#F8FAF6] rounded-[16px] p-3.5 border border-[#EAEFE0] flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
              <CheckCircle2 size={16} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-[#666]">Paid Invoices</p>
              <h2 className="text-base font-extrabold text-[#1E4841] leading-tight">$97,400</h2>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#BBF49C] text-[#1E4841]">
              <TrendingUp size={10} /> 2.74%
            </span>
            <p className="text-[8px] text-[#888] mt-1 leading-none">vs last month <span className="font-semibold text-[#555]">$94,800</span></p>
          </div>
        </div>

        {/* Card 3: Unpaid Invoices */}
        <div className="bg-[#F8FAF6] rounded-[16px] p-3.5 border border-[#EAEFE0] flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
              <AlertCircle size={16} />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-[#666]">Unpaid Invoices</p>
              <h2 className="text-base font-extrabold text-[#1E4841] leading-tight">$41,100</h2>
            </div>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#FEE2E2] text-[#EF4444]">
              <TrendingDown size={10} /> 13.92%
            </span>
            <p className="text-[8px] text-[#888] mt-1 leading-none">vs last month <span className="font-semibold text-[#555]">$47,750</span></p>
          </div>
        </div>

      </div>

      {/* Filter Controls & Action Bar Row */}
      <div className="flex flex-wrap justify-between items-center gap-2.5 shrink-0">
        
        {/* Status Filter Segmented Pills (Left) */}
        <div className="bg-[#F4F6F0] p-1 rounded-full flex gap-1 border border-[#EAEFE0]">
          {['All', 'Paid', 'Unpaid', 'Overdue'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1 rounded-full text-[10.5px] font-bold cursor-pointer transition-all ${
                  isActive 
                    ? 'bg-[#1E4841] text-white shadow-2xs' 
                    : 'text-[#666] hover:text-[#1E4841] hover:bg-black/5'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Search, Filter & CTA Buttons (Right) */}
        <div className="flex items-center gap-2.5">
          
          {/* Search Input */}
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search invoice" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#F4F6F0] rounded-full py-1.5 pl-3.5 pr-8 w-52 text-[10.5px] focus:outline-none placeholder:text-[#888] border-none font-medium"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]" size={12} />
          </div>

          {/* Filter Dropdown Button */}
          <button className="bg-white border border-[#EAEFE0] rounded-full py-1.5 px-3.5 text-[10.5px] font-semibold text-[#1E4841] shadow-2xs flex items-center gap-1.5 hover:border-[#BBF49C] cursor-pointer">
            <SlidersHorizontal size={11} className="text-[#888]" />
            <span>Filter</span>
            <ChevronDown size={11} className="text-[#888]" />
          </button>

          {/* Add Invoice CTA Button */}
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-[#1E4841] text-white px-4 py-1.5 rounded-full text-[11px] font-bold shadow-2xs hover:bg-[#15342F] transition-colors cursor-pointer flex items-center gap-1"
          >
            <Plus size={13} />
            <span>Add Invoice</span>
          </button>

        </div>

      </div>

      {/* Main Invoices Data Table Card Container */}
      <div className="bg-white rounded-[18px] p-4 pr-5 md:pr-6 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between flex-1 min-h-0">
        
        <div className="w-full overflow-x-hidden flex-1">
          <table className="w-full text-left border-collapse table-auto align-middle">
            
            {/* Table Header with Light Green Background (#EBF3EB) */}
            <thead>
              <tr className="bg-[#EBF3EB] text-[9.5px] font-bold text-[#1E4841] rounded-[10px] border-b border-[#E0E9DA]">
                <th className="w-[3%] py-2.5 pl-3 text-center rounded-l-[10px] align-middle">
                  <input 
                    type="checkbox" 
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="w-3.5 h-3.5 rounded border-[#CCC] text-[#1E4841] focus:ring-0 cursor-pointer accent-[#1E4841]"
                  />
                </th>
                <th className="w-[28%] py-2.5 px-2 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                    <span>Invoice Name</span> <ArrowUpDown size={10} className="text-[#1E4841]" />
                  </div>
                </th>
                <th className="w-[18%] py-2.5 px-2 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                    <span>Invoice ID</span> <ArrowUpDown size={10} className="text-[#1E4841]" />
                  </div>
                </th>
                <th className="w-[14%] py-2.5 px-2 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                    <span>Total Amount</span> <ArrowUpDown size={10} className="text-[#1E4841]" />
                  </div>
                </th>
                <th className="w-[23%] py-2.5 px-2 align-middle">
                  <div className="flex items-center gap-1 cursor-pointer hover:opacity-80">
                    <span>Date & Time</span> <ArrowUpDown size={10} className="text-[#1E4841]" />
                  </div>
                </th>
                <th className="w-[10%] py-2.5 px-2 text-center align-middle">
                  <div className="flex items-center justify-center gap-1 cursor-pointer hover:opacity-80">
                    <span>Status</span> <ArrowUpDown size={10} className="text-[#1E4841]" />
                  </div>
                </th>
                <th className="w-[4%] py-2.5 pr-3 text-right rounded-r-[10px] align-middle"></th>
              </tr>
            </thead>

            {/* Table Body Rows */}
            <tbody>
              {filteredInvoices.map((inv) => {
                const IconComp = inv.icon;
                const isChecked = selectedRows.includes(inv.id);
                return (
                  <tr key={inv.id} className="border-b border-[#F0F4E8]/80 last:border-none hover:bg-[#F9FBF8] transition-colors">
                    
                    {/* Checkbox */}
                    <td className="w-[3%] py-2.5 pl-3 text-center align-middle">
                      <input 
                        type="checkbox" 
                        checked={isChecked}
                        onChange={() => handleRowCheck(inv.id)}
                        className="w-3.5 h-3.5 rounded border-[#CCC] text-[#1E4841] focus:ring-0 cursor-pointer accent-[#1E4841]"
                      />
                    </td>

                    {/* Invoice Name with Circle Category Icon */}
                    <td className="w-[28%] py-2.5 px-2 align-middle overflow-hidden">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
                          <IconComp size={11} />
                        </div>
                        <span className="text-[10px] font-bold text-[#1E4841] truncate">{inv.name}</span>
                      </div>
                    </td>

                    {/* Invoice ID */}
                    <td className="w-[18%] py-2.5 px-2 align-middle text-[9.5px] font-mono font-semibold text-[#555] truncate">
                      {inv.invoiceId}
                    </td>

                    {/* Total Amount */}
                    <td className="w-[14%] py-2.5 px-2 align-middle text-[10px] font-bold text-[#1E4841] truncate">
                      {inv.amount}
                    </td>

                    {/* Date & Time */}
                    <td className="w-[23%] py-2.5 px-2 align-middle text-[9.5px] font-medium text-[#666] truncate whitespace-nowrap">
                      {inv.date}
                    </td>

                    {/* Status Badge */}
                    <td className="w-[10%] py-2.5 px-2 text-center align-middle shrink-0">
                      <span className={`px-3 py-0.5 rounded-full text-[8.5px] font-bold inline-block text-center whitespace-nowrap shadow-2xs ${
                        inv.status === 'Paid' 
                          ? 'bg-[#1E4841] text-white' 
                          : inv.status === 'Pending' 
                          ? 'bg-[#BBF49C] text-[#1E4841]' 
                          : inv.status === 'Overdue' 
                          ? 'bg-[#FEE2E2] text-[#EF4444]' 
                          : 'bg-[#E5E7EB] text-[#4B5563]'
                      }`}>
                        {inv.status}
                      </span>
                    </td>

                    {/* Action Three-Dots Menu */}
                    <td className="w-[4%] py-2.5 pr-3 text-right align-middle shrink-0">
                      <button className="text-[#999] hover:text-[#1E4841] p-1 cursor-pointer">
                        <MoreHorizontal size={13} />
                      </button>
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
              <option value={11}>11</option>
              <option value={20}>20</option>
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

      {/* Add Invoice Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-[2000]">
          <div className="bg-white rounded-[20px] p-5 w-full max-w-md border border-[#EAEFE0] shadow-xl relative animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[#1E4841] text-sm">Create New Invoice</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:bg-black/5 cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>

            <form onSubmit={handleAddInvoiceSubmit} className="flex flex-col gap-3">
              <div>
                <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Invoice Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Office Supply Purchase"
                  value={newInvoice.name}
                  onChange={(e) => setNewInvoice({ ...newInvoice, name: e.target.value })}
                  className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Total Amount ($)</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. $450"
                  value={newInvoice.amount}
                  onChange={(e) => setNewInvoice({ ...newInvoice, amount: e.target.value })}
                  className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Status</label>
                <select 
                  value={newInvoice.status}
                  onChange={(e) => setNewInvoice({ ...newInvoice, status: e.target.value })}
                  className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none cursor-pointer"
                >
                  <option value="Pending">Pending</option>
                  <option value="Paid">Paid</option>
                  <option value="Unpaid">Unpaid</option>
                  <option value="Overdue">Overdue</option>
                </select>
              </div>

              <div className="flex justify-end items-center gap-2 pt-2 mt-2 border-t border-[#F0F4E8]">
                <button 
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-1.5 text-xs font-semibold text-[#666] hover:text-[#1E4841] cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-[#1E4841] text-white font-bold text-xs rounded-[10px] hover:bg-[#15342F] shadow-2xs cursor-pointer"
                >
                  Create Invoice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </main>
  );
};

export default InvoicesPage;
