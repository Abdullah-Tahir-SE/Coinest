import React from 'react';
import { 
  Search, 
  Bell, 
  Wifi, 
  MoreVertical, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus,
  Send,
  ArrowDownToLine,
  History,
  AlertTriangle,
  Plane,
  Home,
  SlidersHorizontal,
  ChevronDown,
  Wallet,
  MessageSquare,
  ArrowUpDown
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const cashflowData = [
  { name: 'Jan', income: 4000, expense: -2400 },
  { name: 'Feb', income: 3000, expense: -1398 },
  { name: 'Mar', income: 2000, expense: -9800 },
  { name: 'Apr', income: 2780, expense: -3908 },
  { name: 'May', income: 1890, expense: -4800 },
  { name: 'Jun', income: 6000, expense: -4000 },
  { name: 'Jul', income: 3490, expense: -4300 },
  { name: 'Aug', income: 4000, expense: -2400 },
  { name: 'Sep', income: 3000, expense: -1398 },
  { name: 'Oct', income: 2000, expense: -9800 },
  { name: 'Nov', income: 2780, expense: -3908 },
  { name: 'Dec', income: 1890, expense: -4800 },
];

const transactions = [
  { name: 'Electricity Bill', type: 'Payments', date: '2028-03-01', time: '04:28:48', amount: '$295.81', note: 'Payment for monthly electricity bill', status: 'Failed' },
  { name: 'Weekly Groceries', type: 'Shopping', date: '2028-03-04', time: '04:28:48', amount: '$204.07', note: 'Groceries shopping at local supermarket', status: 'Completed' },
  { name: 'Movie Night', type: 'Entertainment', date: '2028-02-27', time: '04:28:48', amount: '$97.84', note: 'Tickets for movies and snacks', status: 'Pending' },
  { name: 'Medical Check-up', type: 'Healthcare', date: '2028-02-07', time: '04:28:48', amount: '$323.33', note: 'Routine health check-up and medications', status: 'Pending' },
  { name: 'Dinner at Italian Restaurant', type: 'Dining Out', date: '2028-02-11', time: '04:28:48', amount: '$226.25', note: 'Dining out with family at local Italian restaurant', status: 'Pending' },
];

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#EAEFE0] p-2 rounded-lg shadow-md text-[9px] flex flex-col gap-0.5">
        <p className="font-bold text-[#1E4841]">June 2029</p>
        <p className="text-[#666]">Income <span className="font-semibold text-[#1E4841]">$6,000</span></p>
        <p className="text-[#666]">Expense <span className="font-semibold text-[#1E4841]">$4,000</span></p>
      </div>
    );
  }
  return null;
};

const MainContent = ({ onNavigateToTransfer }) => {
  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none pr-1 gap-3">
      
      {/* Header */}
      <header className="flex justify-between items-center shrink-0 pb-1">
        <h1 className="text-lg font-bold text-[#1E4841]">Dashboard</h1>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#999]" size={13} />
            <input 
              type="text" 
              placeholder="Search placeholder" 
              className="bg-[#F4F6F0] rounded-full py-1.5 pl-8 pr-3.5 w-48 text-[11px] focus:outline-none placeholder:text-[#999] border-none"
            />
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
          <div className="flex items-center gap-2 cursor-pointer pl-1">
            <span className="font-semibold text-[11.5px] text-[#1E4841]">Andrew Forbist</span>
            <div className="w-7 h-7 rounded-full bg-[#BBF49C] shrink-0"></div>
          </div>
        </div>
      </header>

      {/* Main Grid Section */}
      <div className="flex flex-1 flex-col justify-between gap-3 min-h-0 animate-fadeIn">
        
        {/* Top Cards Row */}
        <div className="grid grid-cols-12 gap-3 shrink-0">
          {/* Main Balance Card */}
          <div className="col-span-3 bg-[#1E4841] rounded-[18px] p-3.5 text-white flex flex-col justify-between shadow-2xs relative overflow-hidden h-[122px] transition-all duration-300 hover:shadow-xl hover:shadow-[#1E4841]/25 hover:-translate-y-1 group">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="flex justify-between items-start">
              <div className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
                <span className="w-1.2 h-1.2 bg-[#BBF49C] rounded-[1px]"></span>
                <span className="w-1.2 h-1.2 bg-[#BBF49C] rounded-[1px]"></span>
                <span className="w-1.2 h-1.2 bg-[#BBF49C] rounded-[1px]"></span>
                <span className="w-1.2 h-1.2 bg-[#BBF49C] rounded-[1px]"></span>
              </div>
              <Wifi size={15} className="text-white/70 animate-pulse" />
            </div>
            <div>
              <h3 className="text-white/90 text-[10.5px] font-medium leading-none mb-1">Andrew Forbist</h3>
              <p className="text-white/60 text-[9px] leading-none mb-1">Balance Amount</p>
              <div className="flex justify-between items-end gap-1">
                <h2 className="text-xl lg:text-2xl font-bold leading-none text-white">$562,000</h2>
                <div className="flex gap-2 text-white/70 text-[8.5px] shrink-0">
                  <div className="flex flex-col">
                    <span className="opacity-60 text-[7px]">EXP</span>
                    <span className="font-semibold text-white text-[9.5px]">11/29</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="opacity-60 text-[7px]">CVV</span>
                    <span className="font-semibold text-white text-[9.5px]">323</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Small Stat Cards */}
          <div className="col-span-9 grid grid-cols-3 gap-3 h-[122px]">
            {[
              { title: 'Total Income', amount: '$78,000', percentage: '+1.78%', isPositive: true, icon: ArrowUpRight },
              { title: 'Total Expense', amount: '$43,000', percentage: '-1.78%', isPositive: false, icon: ArrowDownRight },
              { title: 'Total Savings', amount: '$56,000', percentage: '+1.24%', isPositive: true, icon: Wallet },
            ].map((stat, idx) => (
              <div key={idx} className="bg-white rounded-[18px] p-3.5 border border-[#EAEFE0] flex flex-col justify-between h-full transition-all duration-300 hover:shadow-md hover:border-[#1E4841]/30 hover:-translate-y-1 cursor-pointer">
                <div className="flex justify-between items-start">
                  <div className={`w-7.5 h-7.5 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110 ${stat.isPositive ? 'bg-[#EBF0E4] text-[#1E4841]' : 'bg-[#FDF2F2] text-[#E54D4D]'}`}>
                    <stat.icon size={14} />
                  </div>
                  <MoreVertical size={14} className="text-[#999] cursor-pointer hover:text-[#1E4841] transition-colors" />
                </div>
                <div>
                  <div className={`inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-full text-[9px] font-bold mb-1 ${stat.isPositive ? 'bg-[#EBF0E4] text-[#1E4841]' : 'bg-[#FDF2F2] text-[#E54D4D]'}`}>
                    <ArrowUpRight size={9} className={!stat.isPositive ? 'rotate-90' : ''} /> {stat.percentage}
                  </div>
                  <h2 className="text-lg lg:text-xl font-bold text-[#1E4841] leading-tight truncate mb-0">${stat.amount.replace('$', '')}</h2>
                  <p className="text-[10.5px] text-[#7A8699] font-medium truncate">{stat.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Middle & Lower Workspace Row */}
        <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
          
          {/* Left Column (Actions, Limit, Saving Plans) */}
          <div className="col-span-4 flex flex-col gap-4 min-h-0">
            {/* Quick Actions */}
            <div className="flex justify-around bg-white rounded-[16px] p-3 border border-[#EAEFE0] shrink-0 shadow-2xs">
              {[
                { icon: Plus, label: 'Top Up' },
                { icon: Send, label: 'Transfer', action: () => onNavigateToTransfer && onNavigateToTransfer() },
                { icon: ArrowDownToLine, label: 'Request' },
                { icon: History, label: 'History' },
              ].map((actionItem, idx) => (
                <div 
                  key={idx} 
                  onClick={actionItem.action}
                  className="flex flex-col items-center gap-1 cursor-pointer group flex-1"
                >
                  <div className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#1E4841] group-hover:bg-[#BBF49C] transition-colors">
                    <actionItem.icon size={13} />
                  </div>
                  <span className="text-[9.5px] font-semibold text-[#555] group-hover:text-[#1E4841] truncate max-w-full text-center">{actionItem.label}</span>
                </div>
              ))}
            </div>

            {/* Daily Limit */}
            <div className="bg-white rounded-[16px] p-3.5 border border-[#EAEFE0] flex flex-col justify-between shrink-0 shadow-2xs">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold text-[#1E4841] text-[11.5px]">Daily Limit</h3>
                <MoreVertical size={14} className="text-[#999] cursor-pointer hover:text-[#1E4841]" />
              </div>
              <div>
                <div className="flex justify-between items-end mb-1.5">
                  <p className="text-[10px] text-[#666] font-medium">
                    <strong className="text-[#1E4841] font-bold">$2,500.00</strong> spent of $20,000.00
                  </p>
                  <span className="font-bold text-[10px] text-[#1E4841]">12.5%</span>
                </div>
                <div className="w-full h-1.5 bg-[#F0F4E8] rounded-full overflow-hidden">
                  <div className="h-full bg-[#1E4841] rounded-full w-[12.5%]"></div>
                </div>
              </div>
            </div>

            {/* Saving Plans */}
            <div className="bg-white rounded-[16px] p-3.5 border border-[#EAEFE0] flex flex-col justify-between flex-1 min-h-0 shadow-2xs">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <h3 className="font-bold text-[#1E4841] text-[11.5px]">Saving Plans</h3>
                  <button className="text-[#888] text-[9.5px] font-bold hover:text-[#1E4841] cursor-pointer">+ Add Plan</button>
                </div>
                <div className="flex items-baseline gap-1.5 mb-2.5">
                  <span className="text-[10px] text-[#666] font-medium">Total Savings:</span>
                  <h2 className="text-sm font-bold text-[#1E4841] leading-none">$84,500</h2>
                </div>
              </div>
              
              <div className="flex flex-col gap-2.5 flex-1 justify-around min-h-0">
                {/* Plan 1 */}
                <div className="border border-[#F0F4E8] rounded-lg p-2 px-2.5">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-5.5 h-5.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#1E4841] shrink-0">
                        <AlertTriangle size={11} />
                      </div>
                      <span className="text-[10.5px] font-bold text-[#1E4841] truncate">Emergency Fund</span>
                    </div>
                    <MoreVertical size={12} className="text-[#999] cursor-pointer shrink-0" />
                  </div>
                  <div className="flex justify-between items-center text-[9.5px] font-semibold mb-1">
                    <span className="text-[#1E4841]">$5,000 <span className="text-[#888] text-[8.5px]">50%</span></span>
                    <span className="text-[#888] text-[8.5px]">Target: $10,000</span>
                  </div>
                  <div className="w-full h-1 bg-[#F0F4E8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#BBF49C] rounded-full w-[50%]"></div>
                  </div>
                </div>

                {/* Plan 2 */}
                <div className="border border-[#F0F4E8] rounded-lg p-2 px-2.5">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-5.5 h-5.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#1E4841] shrink-0">
                        <Plane size={11} />
                      </div>
                      <span className="text-[10.5px] font-bold text-[#1E4841] truncate">Vacation Fund</span>
                    </div>
                    <MoreVertical size={12} className="text-[#999] cursor-pointer shrink-0" />
                  </div>
                  <div className="flex justify-between items-center text-[9.5px] font-semibold mb-1">
                    <span className="text-[#1E4841]">$3,000 <span className="text-[#888] text-[8.5px]">60%</span></span>
                    <span className="text-[#888] text-[8.5px]">Target: $5,000</span>
                  </div>
                  <div className="w-full h-1 bg-[#F0F4E8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#BBF49C] rounded-full w-[60%]"></div>
                  </div>
                </div>

                {/* Plan 3 */}
                <div className="border border-[#F0F4E8] rounded-lg p-2 px-2.5">
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <div className="w-5.5 h-5.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#1E4841] shrink-0">
                        <Home size={11} />
                      </div>
                      <span className="text-[10.5px] font-bold text-[#1E4841] truncate">Home Down Payment</span>
                    </div>
                    <MoreVertical size={12} className="text-[#999] cursor-pointer shrink-0" />
                  </div>
                  <div className="flex justify-between items-center text-[9.5px] font-semibold mb-1">
                    <span className="text-[#1E4841]">$7,250 <span className="text-[#888] text-[8.5px]">36.25%</span></span>
                    <span className="text-[#888] text-[8.5px]">Target: $20,000</span>
                  </div>
                  <div className="w-full h-1 bg-[#F0F4E8] rounded-full overflow-hidden">
                    <div className="h-full bg-[#BBF49C] rounded-full w-[36.25%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Cashflow Chart & Recent Transactions Table) */}
          <div className="col-span-8 flex flex-col gap-4">
            
            {/* Cashflow Chart (Fixed 220px height) */}
            <div className="bg-white rounded-[16px] p-4 border border-[#EAEFE0] flex flex-col justify-between shadow-2xs h-[220px] shrink-0">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-bold text-[#1E4841] text-[11.5px] mb-0.5">Cashflow</h3>
                  <div className="flex items-baseline gap-1.5">
                    <p className="text-[10px] text-[#7A8699] font-medium">Total Balance:</p>
                    <h2 className="text-lg font-bold text-[#1E4841] leading-none">$562,000</h2>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-[10px] font-semibold">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-xs bg-[#1E4841]"></span> Income
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-xs bg-[#BBF49C]"></span> Expense
                    </div>
                  </div>
                  <button className="flex items-center gap-1 bg-transparent border border-[#EAEFE0] px-2 py-0.5 rounded-md text-[9.5px] text-[#555] cursor-pointer hover:border-[#1E4841] transition-colors font-medium">
                    This Year <ChevronDown size={11} />
                  </button>
                </div>
              </div>
              
              <div className="h-[145px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={cashflowData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }} stackOffset="sign">
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 9, fill: '#8E8E8E' }} 
                      dy={4} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fontSize: 8.5, fill: '#8E8E8E' }} 
                      tickFormatter={(val) => `${val/1000}K`} 
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{fill: 'transparent'}} />
                    <Bar dataKey="income" fill="#1E4841" radius={[2, 2, 0, 0]} stackId="a" barSize={9} />
                    <Bar dataKey="expense" fill="#BBF49C" radius={[0, 0, 2, 2]} stackId="a" barSize={9} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Transactions Table */}
            <div className="bg-white rounded-[16px] p-4 border border-[#EAEFE0] flex flex-col justify-between shadow-2xs">
              <div className="flex justify-between items-center mb-2.5">
                <h3 className="font-bold text-[#1E4841] text-[11.5px]">Recent Transactions</h3>
                <div className="flex items-center gap-1.5">
                  <button className="flex items-center gap-1 bg-transparent border border-[#EAEFE0] px-2 py-0.5 rounded-md text-[9.5px] text-[#555] cursor-pointer hover:border-[#1E4841] transition-colors font-medium">
                    This Month <ChevronDown size={11} />
                  </button>
                  <button className="w-5.5 h-5.5 rounded-md border border-[#EAEFE0] flex items-center justify-center text-[#555] hover:border-[#1E4841] transition-colors cursor-pointer">
                    <SlidersHorizontal size={11} />
                  </button>
                </div>
              </div>

              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse table-fixed align-middle">
                  <thead>
                    <tr className="text-[9px] font-semibold text-[#5E7A6B] bg-[#EBF3EB] rounded-lg">
                      <th className="w-[24%] py-2.5 px-2 pl-3 rounded-l-md font-semibold align-middle">
                        <div className="flex items-center gap-1 whitespace-nowrap">Transaction Name <ArrowUpDown size={9} className="text-[#7E998B]" /></div>
                      </th>
                      <th className="w-[19%] py-2.5 px-2 font-semibold align-middle">
                        <div className="flex items-center gap-1 whitespace-nowrap">Date & Time <ArrowUpDown size={9} className="text-[#7E998B]" /></div>
                      </th>
                      <th className="w-[15%] py-2.5 px-2 font-semibold whitespace-nowrap align-middle">Amount</th>
                      <th className="w-[24%] py-2.5 px-2 font-semibold align-middle">
                        <div className="flex items-center gap-1 whitespace-nowrap">Note <ArrowUpDown size={9} className="text-[#7E998B]" /></div>
                      </th>
                      <th className="w-[18%] py-2.5 px-2 pr-4 md:pr-5 text-right rounded-r-md font-semibold align-middle">
                        <div className="flex items-center justify-end gap-1 whitespace-nowrap pr-0.5">Status <ArrowUpDown size={9} className="text-[#7E998B]" /></div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx, idx) => (
                      <tr key={idx} className="border-b border-[#F0F4E8]/60 last:border-none hover:bg-black/[0.01]">
                        <td className="w-[24%] py-2.5 px-2 pl-3 align-middle overflow-hidden">
                          <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight truncate">{tx.name}</p>
                          <p className="text-[8px] text-[#888] font-medium truncate">{tx.type}</p>
                        </td>
                        <td className="w-[19%] py-2.5 px-2 align-middle overflow-hidden">
                          <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight truncate">{tx.date}</p>
                          <p className="text-[8px] text-[#888] font-medium leading-tight truncate">{tx.time}</p>
                        </td>
                        <td className="w-[15%] py-2.5 px-2 text-[9.5px] font-bold text-[#1E4841] align-middle truncate">
                          {tx.amount}
                        </td>
                        <td className="w-[24%] py-2.5 px-2 text-[8.5px] text-[#666] align-middle overflow-hidden text-ellipsis whitespace-nowrap truncate">
                          {tx.note}
                        </td>
                        <td className="w-[18%] py-2.5 px-2 pr-4 md:pr-5 text-right align-middle shrink-0">
                          <span className={`px-2.5 py-0.5 rounded-full text-[8.5px] font-bold inline-block text-center whitespace-nowrap shadow-2xs ${
                            tx.status === 'Completed' ? 'bg-[#EBF3EB] text-[#1E4841] border border-[#BBF49C]' : 
                            tx.status === 'Pending' ? 'bg-[#FFF9E6] text-[#C48200] border border-[#FFE7A3]' : 
                            'bg-[#FDF2F2] text-[#E54D4D] border border-[#FFC2C2]'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

      </div>

    </main>
  );
};

export default MainContent;
