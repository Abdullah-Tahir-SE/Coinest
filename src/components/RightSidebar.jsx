import React from 'react';
import { ChevronDown, MoreVertical } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Rent & Living', value: 2100, color: '#1E4841' },
  { name: 'Investment', value: 525, color: '#BBF49C' },
  { name: 'Education', value: 420, color: '#CBE5C1' },
  { name: 'Food & Drink', value: 280, color: '#A0B498' },
  { name: 'Entertainment', value: 175, color: '#7E8F76' },
];

const RightSidebar = () => {
  return (
    <aside className="w-[250px] pl-3.5 border-l border-[#F0F4E8] flex flex-col justify-between h-full shrink-0 select-none animate-fadeIn">
      
      {/* Statistic Section */}
      <div className="flex flex-col justify-between flex-1 pb-3">
        <div>
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-bold text-[#1E4841]">Statistic</h3>
            <button className="flex items-center gap-0.5 bg-transparent border-none text-[9.5px] text-[#666] cursor-pointer hover:text-[#1E4841] transition-colors font-medium">
              This Month <ChevronDown size={10} />
            </button>
          </div>
          
          <div className="flex gap-3 border-b border-[#F0F4E8] mb-2">
            <button className="bg-transparent border-none pb-1 text-[10px] text-[#888] font-medium cursor-pointer hover:text-[#1E4841] transition-colors">
              Income <span className="text-[9px] opacity-75">($4,800)</span>
            </button>
            <button className="bg-transparent border-none pb-1 text-[10px] font-bold cursor-pointer relative text-[#1E4841]">
              Expense <span className="text-[9px] opacity-75">($3,500)</span>
              <span className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#BBF49C]"></span>
            </button>
          </div>

          {/* Scaled-Up Donut Chart */}
          <div className="relative h-[135px] flex justify-center items-center my-2 group">
            <ResponsiveContainer width="100%" height={135}>
              <PieChart>
                <Pie
                  data={data}
                  innerRadius={42}
                  outerRadius={58}
                  paddingAngle={2.5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} className="transition-opacity duration-300 hover:opacity-80 cursor-pointer" />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center text-center transition-transform duration-300 group-hover:scale-105">
              <span className="text-[9px] text-[#888] leading-tight font-medium">Total Expense</span>
              <span className="text-sm font-bold text-[#1E4841] leading-none mt-0.5">$3,500</span>
            </div>
          </div>

          {/* Breakdown Legend with Even Spacing */}
          <div className="flex flex-col gap-2.5 my-1">
            {data.map((item, index) => (
              <div className="flex items-center justify-between gap-1.5 p-1 rounded-lg transition-all duration-200 hover:bg-[#F4F6F0] hover:translate-x-0.5 cursor-pointer" key={index}>
                <div className="flex items-center gap-2 min-w-0">
                  <div 
                    className="w-6 h-4 rounded-xs flex items-center justify-center text-[8.5px] font-bold shrink-0 shadow-2xs transition-transform duration-200 hover:scale-110"
                    style={{ backgroundColor: item.color, color: index === 0 ? 'white' : '#1E4841' }}
                  >
                    {Math.round((item.value / 3500) * 100)}%
                  </div>
                  <span className="text-[10.5px] text-[#555] font-medium truncate">{item.name}</span>
                </div>
                <span className="text-[10.5px] font-bold text-[#1E4841] shrink-0 pl-1">${item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="pt-3 border-t border-[#F0F4E8] mt-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xs font-bold text-[#1E4841]">Recent Activity</h3>
            <button className="bg-transparent border-none cursor-pointer text-[#888] hover:text-[#1E4841] transition-colors">
              <MoreVertical size={13} />
            </button>
          </div>

          <div className="flex flex-col gap-2">
            <h4 className="text-[10px] font-bold text-[#1E4841]">Today</h4>
            
            <div className="flex flex-col relative pl-0.5">
              {[
                { name: 'Jamie Smith', action: 'updated account settings', time: '16:05' },
                { name: 'Alex Johnson', action: 'logged in', time: '13:05' },
                { name: 'Morgan Lee', action: 'added a new savings goal for vacation', time: '02:05' },
              ].map((activity, idx, arr) => (
                <div key={idx} className="flex gap-2 relative pb-2.5 last:pb-0 group">
                  {idx < arr.length - 1 && (
                    <span className="absolute left-[9px] top-[18px] bottom-0 w-[1px] bg-[#BBF49C]"></span>
                  )}
                  <div className="w-5 h-5 rounded-full shrink-0 bg-[#BBF49C] z-10 transition-transform duration-200 group-hover:scale-125 shadow-2xs"></div>
                  <div>
                    <p className="text-[9.5px] leading-tight text-[#1E4841] transition-colors group-hover:text-black">
                      <span className="font-semibold">{activity.name}</span> {activity.action}
                    </p>
                    <span className="text-[8px] text-[#888] block mt-0.5">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>

            <h4 className="text-[10px] font-bold text-[#1E4841] mt-1">Yesterday</h4>

            <div className="flex flex-col relative pl-0.5">
              {[
                { name: 'Taylor Green', action: 'reviewed recent transactions', time: '21:05' },
                { name: 'Wilson Baptista', action: 'transferred funds to emergency fund', time: '09:05' },
              ].map((activity, idx, arr) => (
                <div key={idx} className="flex gap-2 relative pb-2.5 last:pb-0 group">
                  {idx < arr.length - 1 && (
                    <span className="absolute left-[9px] top-[18px] bottom-0 w-[1px] bg-[#BBF49C]"></span>
                  )}
                  <div className="w-5 h-5 rounded-full shrink-0 bg-[#BBF49C] z-10 transition-transform duration-200 group-hover:scale-125 shadow-2xs"></div>
                  <div>
                    <p className="text-[9.5px] leading-tight text-[#1E4841] transition-colors group-hover:text-black">
                      <span className="font-semibold">{activity.name}</span> {activity.action}
                    </p>
                    <span className="text-[8px] text-[#888] block mt-0.5">{activity.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </aside>
  );
};

export default RightSidebar;
