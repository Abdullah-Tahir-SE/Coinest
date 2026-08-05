import React, { useState } from 'react';
import {
  Search,
  Bell,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  SlidersHorizontal,
  Star,
  RotateCw,
  MoreVertical,
  MoreHorizontal,
  ArrowLeft,
  Archive,
  Trash2
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const budgetData = [
  { name: 'Rent & Living', value: 2100, color: '#1E4841', percentage: '60%', badgeBg: 'bg-[#1E4841]', badgeText: 'text-white' },
  { name: 'Investment', value: 525, color: '#BBF49C', percentage: '15%', badgeBg: 'bg-[#BBF49C]', badgeText: 'text-[#1E4841]' },
  { name: 'Education', value: 420, color: '#CBE5C1', percentage: '12%', badgeBg: 'bg-[#CBE5C1]', badgeText: 'text-[#1E4841]' },
  { name: 'Food & Drink', value: 280, color: '#D4EBD0', percentage: '8%', badgeBg: 'bg-[#D4EBD0]', badgeText: 'text-[#1E4841]' },
  { name: 'Entertainment', value: 175, color: '#E2E6DF', percentage: '5%', badgeBg: 'bg-[#E2E6DF]', badgeText: 'text-[#1E4841]' },
];

const mockEmails = [
  {
    id: 1,
    sender: 'Account Security Update',
    subject: 'Your password was successfully updated.',
    snippet: 'Your password was successfully updated.',
    time: '03:45 PM',
    unread: false,
    starred: false,
  },
  {
    id: 2,
    sender: 'Successful Transfer Completed',
    subject: 'Your transfer of $1,000 to Sarah Connors is complete.',
    snippet: 'Your transfer of $1,000 to Sarah Connors is complete.',
    time: '08:00 AM',
    unread: false,
    starred: false,
  },
  {
    id: 3,
    sender: 'Payment Received',
    subject: "You've received a payment of $750 from Mike Johnson.",
    snippet: "You've received a payment of $750 from Mike Johnson.",
    time: 'Sep 21',
    unread: false,
    starred: false,
  },
  {
    id: 4,
    sender: 'Investment Alert: Tech Stocks Surge',
    subject: 'Check out the latest surge in tech stocks today!',
    snippet: 'Check out the latest surge in tech stocks today!',
    time: 'Sep 19',
    unread: false,
    starred: false,
  },
  {
    id: 5,
    sender: 'Monthly Account Summary',
    subject: 'Your monthly account summary is ready to view.',
    snippet: 'Your monthly account summary is ready to view.',
    time: 'Sep 17',
    unread: false,
    starred: false,
  },
  {
    id: 6,
    sender: 'Budget Close to Limit',
    subject: 'You are nearing your set budget limit for groceries this month.',
    snippet: 'You are nearing your set budget limit for groceries this month.',
    time: 'Sep 17',
    unread: false,
    starred: false,
  },
  {
    id: 7,
    sender: 'Scheduled Maintenance Reminder',
    subject: 'We will undergo scheduled maintenance from 12 AM to 3 AM tonight.',
    snippet: 'We will undergo scheduled maintenance from 12 AM to 3 AM tonight.',
    time: 'Sep 14',
    unread: false,
    starred: false,
  },
  {
    id: 8,
    sender: 'New Feature: Advanced Budgeting...',
    subject: 'Explore our new advanced budgeting tools to better manage your finances.',
    snippet: 'Explore our new advanced budgeting tools to better manage your finances.',
    time: 'Sep 14',
    unread: true,
    starred: false,
    isActive: true,
  },
  {
    id: 9,
    sender: 'Annual Account Review Ready',
    subject: 'Your yearly financial review is now available. Discover insights and trends based on your last...',
    snippet: 'Your yearly financial review is now available. Discover insights and trends based on your last...',
    time: 'Sep 13',
    unread: false,
    starred: false,
  },
  {
    id: 10,
    sender: 'Credit Score Update',
    subject: 'Your latest credit score has been updated. Check your dashboard to see how your credit...',
    snippet: 'Your latest credit score has been updated. Check your dashboard to see how your credit...',
    time: 'Sep 12',
    unread: false,
    starred: false,
  }
];

const InboxPage = () => {
  const [selectedEmailId, setSelectedEmailId] = useState(8);
  const [searchQuery, setSearchQuery] = useState('');
  const [emails, setEmails] = useState(mockEmails);
  const [selectAll, setSelectAll] = useState(false);

  const toggleStar = (id, e) => {
    e.stopPropagation();
    setEmails(prev => prev.map(item => item.id === id ? { ...item, starred: !item.starred } : item));
  };

  const filteredEmails = emails.filter(e => 
    e.sender.toLowerCase().includes(searchQuery.toLowerCase()) || 
    e.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-3.5">
      
      {/* Top Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-lg font-bold text-[#1E4841]">Inbox</h1>

        <div className="flex items-center gap-3">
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

      {/* 2-COLUMN MAIN CONTENT SPLIT VIEW */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch flex-1 min-h-0">

        {/* LEFT PANEL (~38% Width / col-span-5): Email List */}
        <div className="col-span-5 bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between h-full min-h-0 overflow-hidden">
          
          <div className="flex flex-col h-full min-h-0">
            
            {/* Search Input Bar & Filter Toggle */}
            <div className="flex items-center gap-2 mb-2 shrink-0">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Search inbox"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#F4F6F0] rounded-full py-1.5 pl-8 pr-3 text-xs focus:outline-none placeholder:text-[#888] border border-[#EAEFE0] font-medium"
                />
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#888]" size={13} />
              </div>
              <button className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] border border-[#EAEFE0] flex items-center justify-center text-[#1E4841] hover:bg-[#EBF4EC] cursor-pointer transition-colors shrink-0">
                <SlidersHorizontal size={13} />
              </button>
            </div>

            {/* Action Bar (Checkbox Dropdown, Refresh, Options) */}
            <div className="flex justify-between items-center py-1.5 px-1 border-b border-[#F0F4E8] mb-2 text-xs text-[#666] shrink-0">
              <div className="flex items-center gap-1.5">
                <input 
                  type="checkbox"
                  checked={selectAll}
                  onChange={() => setSelectAll(!selectAll)}
                  className="w-3.5 h-3.5 accent-[#1E4841] rounded-xs cursor-pointer"
                />
                <ChevronDown size={11} className="text-[#666] cursor-pointer" />
              </div>

              <div className="flex items-center gap-2">
                <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer transition-colors p-1">
                  <RotateCw size={13} />
                </button>
                <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer transition-colors p-1">
                  <MoreVertical size={13} />
                </button>
              </div>
            </div>

            {/* Email List Items Container */}
            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-1.5 scrollbar-thin">
              {filteredEmails.map((email) => {
                const isActive = email.id === selectedEmailId;
                return (
                  <div
                    key={email.id}
                    onClick={() => setSelectedEmailId(email.id)}
                    className={`p-2.5 rounded-[14px] cursor-pointer transition-all border flex items-start gap-2.5 relative ${
                      isActive
                        ? 'bg-[#EBF4EC] border-[#BBF49C] shadow-2xs'
                        : 'bg-white border-transparent hover:bg-[#F9FBF8] hover:border-[#EAEFE0]'
                    }`}
                  >
                    {/* Checkbox */}
                    <input 
                      type="checkbox"
                      checked={isActive}
                      readOnly
                      className="w-3.5 h-3.5 accent-[#1E4841] rounded-xs cursor-pointer shrink-0 mt-0.5"
                    />

                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="flex justify-between items-baseline gap-1">
                        <span className={`text-[11.5px] truncate ${isActive ? 'font-bold text-[#1E4841]' : 'font-semibold text-[#333]'}`}>
                          {email.sender}
                        </span>
                        <span className="text-[9.5px] text-[#888] font-medium shrink-0">{email.time}</span>
                      </div>

                      <p className="text-[10px] text-[#777] leading-tight line-clamp-1 font-normal">
                        {email.snippet}
                      </p>
                    </div>

                    {/* Star Icon on Far Right */}
                    <button 
                      onClick={(e) => toggleStar(email.id, e)}
                      className="bg-transparent border-none cursor-pointer shrink-0 mt-0.5 pl-0.5"
                    >
                      <Star
                        size={12.5}
                        className={email.starred ? 'fill-[#F59E0B] text-[#F59E0B]' : 'text-[#DDD] hover:text-[#888]'}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

        {/* RIGHT PANEL (~62% Width / col-span-7): Detailed Email Reader View */}
        <div className="col-span-7 bg-white rounded-[20px] p-5 md:p-6 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between h-full min-h-0 overflow-y-auto">
          
          <div className="flex flex-col h-full">
            
            {/* Top Action Toolbar Bar */}
            <div className="flex justify-between items-center pb-3 border-b border-[#F0F4E8] mb-4 shrink-0">
              <div className="flex items-center gap-2">
                <button className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#1E4841] hover:bg-[#EBF4EC] cursor-pointer transition-colors border border-[#EAEFE0]">
                  <ArrowLeft size={13} />
                </button>
                <button className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:text-[#1E4841] hover:bg-[#EBF4EC] cursor-pointer transition-colors border border-[#EAEFE0]">
                  <Archive size={13} />
                </button>
                <button className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:text-[#E54D4D] hover:bg-[#FDE8E8] cursor-pointer transition-colors border border-[#EAEFE0]">
                  <Trash2 size={13} />
                </button>
                <button className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:text-[#1E4841] hover:bg-[#EBF4EC] cursor-pointer transition-colors border border-[#EAEFE0]">
                  <MoreVertical size={13} />
                </button>
              </div>

              {/* Pagination Counter */}
              <div className="flex items-center gap-2.5 text-xs text-[#666] font-semibold">
                <span>4 from 36</span>
                <div className="flex items-center gap-1">
                  <button className="w-6 h-6 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:text-[#1E4841] cursor-pointer border border-[#EAEFE0]">
                    <ChevronLeft size={12} />
                  </button>
                  <button className="w-6 h-6 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:text-[#1E4841] cursor-pointer border border-[#EAEFE0]">
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </div>

            {/* Email Subject Title & Date */}
            <div className="mb-3 shrink-0">
              <h2 className="text-lg md:text-xl font-bold text-[#1E4841] tracking-tight mb-1">
                New Feature: Advanced Budgeting Tools
              </h2>
              <p className="text-[10.5px] text-[#888] font-normal">
                14 September 2028, 07:00 AM
              </p>
            </div>

            <div className="border-b border-[#F0F4E8] mb-4"></div>

            {/* Email Body Content */}
            <div className="flex-1 text-xs text-[#333] leading-relaxed space-y-3.5 pr-1 overflow-y-auto font-sans">
              <p className="font-normal text-[#333]">
                "Hello Andrew,
              </p>

              <p className="text-[#444] text-[11.5px] leading-relaxed">
                We're excited to announce the launch of our new Advanced Budgeting Tools! Designed to give you greater control over your finances, these tools come packed with features that allow for more detailed budgeting, customized spending alerts, and interactive financial health assessments.
              </p>

              <p className="text-[#444] text-[11.5px] leading-relaxed">
                Starting today, you can access these features through your Coinest dashboard. Here's what you can look forward to:
              </p>

              {/* Bulleted List */}
              <ul className="space-y-1.5 pl-4 text-[11.5px] text-[#333] list-disc">
                <li>
                  <strong>Custom Budget Categories:</strong> Tailor your budget to match your spending habits with customizable categories.
                </li>
                <li>
                  <strong>Spending Alerts:</strong> Set up alerts to notify you when you're close to reaching your budget limit in any category.
                </li>
                <li>
                  <strong>Financial Health Score:</strong> Use our new tool to get a snapshot of your financial health based on your income, expenses, and savings.
                </li>
              </ul>

              {/* EMBEDDED BODY WIDGETS GRID (EXACT MATCH TO PICTURE 3 REFERENCE DESIGN) */}
              <div className="grid grid-cols-12 gap-3.5 my-4">

                {/* Left Card (col-span-7 / 58% Width): Budget Categories with Legend */}
                <div className="col-span-7 bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-[#1E4841]">Budget Categories</span>
                      <button className="bg-transparent border-none text-[10px] text-[#666] font-medium flex items-center gap-1 cursor-pointer hover:text-[#1E4841]">
                        <span>This Month</span>
                        <ChevronDown size={10} />
                      </button>
                    </div>

                    <div className="grid grid-cols-12 gap-2 items-center my-2">
                      {/* Left: Donut Chart */}
                      <div className="col-span-5 relative h-28 flex items-center justify-center">
                        <ResponsiveContainer width="100%" height={110}>
                          <PieChart>
                            <Pie
                              data={budgetData}
                              innerRadius={28}
                              outerRadius={44}
                              paddingAngle={3}
                              dataKey="value"
                              stroke="none"
                            >
                              {budgetData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip 
                              formatter={(val) => `$${val}`}
                              contentStyle={{ fontSize: '10px', borderRadius: '8px', background: '#1E4841', color: '#fff' }}
                            />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                          <span className="text-[7.5px] text-[#888] font-medium block">Total Budget</span>
                          <span className="text-xs font-extrabold text-[#1E4841]">$3,500</span>
                        </div>
                      </div>

                      {/* Right: Legend Breakdown List with Percentage Badges */}
                      <div className="col-span-7 flex flex-col gap-1.5">
                        {budgetData.map((item) => (
                          <div key={item.name} className="flex justify-between items-center text-[10px]">
                            <div className="flex items-center gap-1.5 min-w-0">
                              <span className={`px-1 py-0.5 rounded-[3px] text-[8.5px] font-bold shrink-0 ${item.badgeBg} ${item.badgeText}`}>
                                {item.percentage}
                              </span>
                              <span className="text-[#444] font-medium truncate">{item.name}</span>
                            </div>
                            <span className="font-bold text-[#1E4841] shrink-0 pl-1">${item.value.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column (col-span-5 / 42% Width): Stacked Spending Limits & Finance Score */}
                <div className="col-span-5 flex flex-col gap-3">
                  
                  {/* Top Card: Spending Limits */}
                  <div className="bg-[#F0F6EC] rounded-[20px] p-3.5 border border-[#E4EEE0] shadow-2xs flex flex-col justify-between flex-1">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-[#1E4841]">Spending Limits</span>
                        <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                          <MoreHorizontal size={13} />
                        </button>
                      </div>

                      {/* Dual-Segment Solid Bar */}
                      <div className="my-2.5">
                        <div className="w-full h-5 bg-[#BBF49C] rounded-md overflow-hidden flex">
                          <div className="bg-[#1E4841] h-full w-[45%]"></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[9.5px]">
                      <span className="text-[#666] font-medium">$4,500.00 <span className="text-[#888]">spent of $10,000.00</span></span>
                      <span className="font-bold text-xs text-[#1E4841]">45%</span>
                    </div>
                  </div>

                  {/* Bottom Card: Finance Score */}
                  <div className="bg-[#F0F6EC] rounded-[20px] p-3.5 border border-[#E4EEE0] shadow-2xs flex flex-col justify-between flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <span className="text-xs font-bold text-[#1E4841]">Finance Score</span>
                        <span className="text-[9.5px] text-[#888] font-medium block mt-0.5">Finance Quality</span>
                        <h4 className="text-base font-extrabold text-[#1E4841] mt-0.5">Excellent</h4>
                      </div>
                      
                      <div className="flex flex-col items-end">
                        <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer mb-1">
                          <MoreHorizontal size={13} />
                        </button>
                        <span className="text-xl font-extrabold text-[#1E4841]">92%</span>
                      </div>
                    </div>

                    {/* Dual-Segment Solid Bar */}
                    <div className="w-full h-5 bg-[#BBF49C] rounded-md overflow-hidden flex mt-1">
                      <div className="bg-[#1E4841] h-full w-[70%]"></div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Closing Paragraphs & Sign-off */}
              <p className="text-[#444] text-[11.5px] leading-relaxed">
                We believe these tools will help you make more informed financial decisions and achieve your financial goals more efficiently. To get started, simply log in to your dashboard, and you'll find everything set up under the 'Budgeting' section.
              </p>

              <p className="text-[#444] text-[11.5px] leading-relaxed">
                As always, we're here to support you on your financial journey. If you have questions or need assistance getting started, don't hesitate to reach out to our support team.
              </p>

              <div className="pt-3 border-t border-[#F0F4E8] text-[#333] space-y-0.5">
                <p className="font-semibold text-xs text-[#1E4841]">Happy budgeting!</p>
                <p className="font-medium text-xs text-[#333]">Best,</p>
                <p className="font-bold text-xs text-[#1E4841]">The Coinest Team</p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default InboxPage;
