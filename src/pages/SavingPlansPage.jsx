import React, { useState } from 'react';
import { 
  Bell, 
  MessageSquare, 
  Plus, 
  ChevronDown, 
  ArrowUpDown, 
  MoreHorizontal,
  Bookmark,
  Shield,
  Plane,
  Home,
  GraduationCap,
  Car,
  Umbrella,
  TrendingUp,
  X
} from 'lucide-react';

const initialSavingPlans = [
  {
    id: 'emergency_fund',
    title: 'Emergency Fund',
    icon: Shield,
    saved: 6000,
    target: 10000,
    percent: 60,
    status: 'In Progress',
    statusBg: 'text-[#1E4841]',
    members: ['Andrew Forbist'],
    dueDate: '15 November, 2028',
    remainingDays: 103,
    tips: 'Set aside 10% of monthly salary for unexpected emergencies.'
  },
  {
    id: 'vacation_fund',
    title: 'Vacation Fund',
    icon: Plane,
    saved: 3000,
    target: 5000,
    percent: 60,
    status: 'In Progress',
    statusBg: 'text-[#1E4841]',
    members: ['Andrew Forbist', 'Sarah Connors', 'Mike Johnson'],
    dueDate: '31 December, 2028',
    remainingDays: 95,
    tips: 'Mission: Save $21 per day for 95 days to meet goal.'
  },
  {
    id: 'retirement_fund',
    title: 'Retirement Fund',
    icon: Umbrella,
    saved: 5600,
    target: 20000,
    percent: 28,
    status: 'In Progress',
    statusBg: 'text-[#1E4841]',
    members: ['Andrew Forbist'],
    dueDate: '20 December, 2035',
    remainingDays: 2650,
    tips: 'Invest in high-yield retirement funds to build compound interest.'
  },
  {
    id: 'home_down_payment',
    title: 'Home Down Payment',
    icon: Home,
    saved: 25000,
    target: 25000,
    percent: 100,
    status: 'Completed',
    statusBg: 'text-[#1E4841] font-bold',
    members: ['Andrew Forbist', 'Sarah Connors'],
    dueDate: '01 August, 2028',
    remainingDays: 0,
    tips: 'Goal achieved! Ready for home purchase down payment.'
  },
  {
    id: 'education_fund',
    title: 'Education Fund (for children)',
    icon: GraduationCap,
    saved: 6000,
    target: 15000,
    percent: 40,
    status: 'In Progress',
    statusBg: 'text-[#1E4841]',
    members: ['Andrew Forbist', 'Sarah Connors'],
    dueDate: '10 June, 2030',
    remainingDays: 1400,
    tips: 'Automate weekly transfers into college savings account.'
  },
  {
    id: 'car_replacement',
    title: 'Car Replacement Fund',
    icon: Car,
    saved: 2000,
    target: 8000,
    percent: 25,
    status: 'Behind Schedule',
    statusBg: 'text-[#E54D4D] font-bold',
    members: ['Andrew Forbist'],
    dueDate: '30 October, 2028',
    remainingDays: 87,
    tips: 'Increase monthly contribution by $150 to catch up.'
  }
];

const balanceMonthsData = [
  { month: 'Jan', val: 1800, x: 25, y: 55 },
  { month: 'Feb', val: 1400, x: 50, y: 65 },
  { month: 'Mar', val: 2100, x: 75, y: 50 },
  { month: 'Apr', val: 1900, x: 100, y: 58 },
  { month: 'May', val: 3200, x: 125, y: 32 },
  { month: 'Jun', val: 3875, x: 150, y: 20, active: true },
  { month: 'Jul', val: 3100, x: 175, y: 35 },
  { month: 'Aug', val: 3450, x: 200, y: 28 },
  { month: 'Sep', val: 3250, x: 225, y: 32 },
  { month: 'Oct', val: 4100, x: 250, y: 15 },
  { month: 'Nov', val: 4300, x: 275, y: 12 },
  { month: 'Dec', val: 4500, x: 300, y: 8 }
];

const planTransactions = [
  { id: 1, type: 'Income - Andrew Forbist', date: '2028-09-01 - 09:00 AM', amount: '+$500', isPositive: true, note: 'Monthly contribution to fund' },
  { id: 2, type: 'Income - Sarah Connors', date: '2028-09-01 - 10:15 AM', amount: '+$500', isPositive: true, note: 'Monthly contribution to fund' },
  { id: 3, type: 'Income - Mike Johnson', date: '2028-09-01 - 11:30 AM', amount: '+$500', isPositive: true, note: 'Monthly contribution to fund' },
  { id: 4, type: 'Withdraw - Andrew Forbist', date: '2028-07-15 - 02:00 PM', amount: '-$200', isPositive: false, note: 'Used for urgent travel booking' }
];

const SavingPlansPage = () => {
  const [selectedPlanId, setSelectedPlanId] = useState('vacation_fund');
  const [hoveredBalanceMonth, setHoveredBalanceMonth] = useState('Jun');
  const [showAddPlanModal, setShowAddPlanModal] = useState(false);

  const activePlan = initialSavingPlans.find(p => p.id === selectedPlanId) || initialSavingPlans[1];
  const ActiveIcon = activePlan.icon;

  const currentBalanceData = balanceMonthsData.find(m => m.month === hoveredBalanceMonth) || balanceMonthsData[5];

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-3">
      
      {/* Top Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-lg font-bold text-[#1E4841]">Saving Plans</h1>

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

      {/* 1. Top Metric KPI Summary Cards (3 Cards) */}
      <div className="grid grid-cols-3 gap-3.5 shrink-0">
        
        {/* Card 1: Total Savings */}
        <div className="bg-[#EFF4E8] rounded-[20px] p-3.5 border border-[#E5EBDD] shadow-2xs flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-[#666] mb-0.5">Total Savings</p>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-[#1E4841] tracking-tight">$47,600</h2>
              <span className="bg-[#BBF49C] text-[#1E4841] text-[8.5px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <TrendingUp size={9} /> 4.20%
              </span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-[14px] bg-white border border-[#EAEFE0] flex items-center justify-center text-[#1E4841] shadow-2xs">
            <Bookmark size={15} />
          </div>
        </div>

        {/* Card 2: Total Target */}
        <div className="bg-[#EFF4E8] rounded-[20px] p-3.5 border border-[#E5EBDD] shadow-2xs flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-[#666] mb-0.5">Total Target</p>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-[#1E4841] tracking-tight">$83,000</h2>
              <span className="bg-[#FDE8E8] text-[#E54D4D] text-[8.5px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <TrendingUp size={9} /> 2.40%
              </span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-[14px] bg-white border border-[#EAEFE0] flex items-center justify-center text-[#1E4841] shadow-2xs">
            <Bookmark size={15} />
          </div>
        </div>

        {/* Card 3: Total Plans */}
        <div className="bg-[#EFF4E8] rounded-[20px] p-3.5 border border-[#E5EBDD] shadow-2xs flex justify-between items-center">
          <div>
            <p className="text-[10px] font-bold text-[#666] mb-0.5">Total Plans</p>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-[#1E4841] tracking-tight">27</h2>
              <span className="bg-[#BBF49C] text-[#1E4841] text-[8.5px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                <TrendingUp size={9} /> 8.20%
              </span>
            </div>
          </div>
          <div className="w-9 h-9 rounded-[14px] bg-white border border-[#EAEFE0] flex items-center justify-center text-[#1E4841] shadow-2xs">
            <Bookmark size={15} />
          </div>
        </div>

      </div>

      {/* Main Grid Layout (Left Panel: col-span-3, Right Area: col-span-9) */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch flex-1 min-h-0">
        
        {/* COLUMN 1: "Saving Plans" Stack Panel (Left col-span-3 / ~25% width) */}
        <div className="col-span-3 bg-[#EFF4E8] rounded-[20px] p-3.5 border border-[#E5EBDD] shadow-2xs flex flex-col justify-between h-full min-h-0">
          
          <div className="flex-1 flex flex-col min-h-0">
            {/* Header */}
            <div className="flex justify-between items-center mb-2.5 shrink-0">
              <h2 className="text-xs font-bold text-[#1E4841]">Saving Plans</h2>
              <MoreHorizontal size={13} className="text-[#888] cursor-pointer" />
            </div>

            {/* Vertical Stack of 6 Plan Cards */}
            <div className="flex flex-col gap-2 overflow-y-auto pr-1 flex-1">
              {initialSavingPlans.map((plan) => {
                const IconComponent = plan.icon;
                const isSelected = selectedPlanId === plan.id;

                return (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`bg-white rounded-[16px] p-2.5 border transition-all cursor-pointer shadow-2xs ${
                      isSelected 
                        ? 'border-[#BBF49C] ring-2 ring-[#BBF49C]/60 bg-[#F7FAF4]' 
                        : 'border-[#EAEFE0] hover:border-[#BBF49C]'
                    }`}
                  >
                    {/* Top Row: Icon + Title + Percent/Status */}
                    <div className="flex justify-between items-start mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
                          <IconComponent size={11} />
                        </div>
                        <div>
                          <h3 className="text-[9.5px] font-bold text-[#1E4841] leading-tight max-w-[110px] truncate">{plan.title}</h3>
                          <p className="text-[8px] font-semibold text-[#888]">${plan.saved.toLocaleString()} / ${plan.target.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[9.5px] font-extrabold text-[#1E4841]">{plan.percent}%</span>
                        <p className={`text-[7.5px] font-semibold leading-tight ${plan.statusBg}`}>{plan.status}</p>
                      </div>
                    </div>

                    {/* Progress Bar Dual-Color */}
                    <div className="w-full bg-[#BBF49C] h-2 rounded-full overflow-hidden flex border border-[#EAEFE0]">
                      <div 
                        className="bg-[#1E4841] h-full rounded-full" 
                        style={{ width: `${plan.percent}%` }}
                      ></div>
                      <div 
                        className="bg-[#BBF49C] h-full rounded-r-full" 
                        style={{ width: `${100 - plan.percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom CTA Button: + Add Plan */}
          <button 
            onClick={() => setShowAddPlanModal(true)}
            className="w-full bg-[#1E4841] text-white py-2.5 rounded-[14px] font-bold text-xs hover:bg-[#15342F] transition-colors cursor-pointer shrink-0 mt-2 flex items-center justify-center gap-1.5 shadow-2xs"
          >
            <Plus size={13} />
            <span>Add Plan</span>
          </button>

        </div>

        {/* RIGHT AREA (col-span-9): Top Row [Vacation Fund + (Saving Tips over Balance Graph)] & Bottom Row [Full Width Transactions Table] */}
        <div className="col-span-9 flex flex-col gap-3.5 h-full min-h-0">
          
          {/* TOP ROW GRID (col-span-4 Vacation Fund & col-span-5 Saving Tips + Balance Graph) */}
          <div className="grid grid-cols-9 gap-3.5 items-stretch shrink-0">
            
            {/* SUB-COLUMN 1 (col-span-4): Active Selected Plan View ("Vacation Fund") */}
            <div className="col-span-4 bg-[#EFF4E8] rounded-[20px] p-4 border border-[#E5EBDD] shadow-2xs flex flex-col justify-between">
              
              <div className="flex flex-col gap-3">
                {/* Top Plane Tile + Title */}
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-[12px] bg-white border border-[#EAEFE0] flex items-center justify-center text-[#1E4841] shadow-2xs">
                    <ActiveIcon size={14} />
                  </div>
                  <h2 className="text-sm font-bold text-[#1E4841]">{activePlan.title}</h2>
                </div>

                {/* Saved / Target Header */}
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-extrabold text-[#1E4841] tracking-tight">${activePlan.saved.toLocaleString()}</span>
                    <span className="text-xs font-semibold text-[#888]">/${activePlan.target.toLocaleString()}</span>
                  </div>
                </div>

                {/* Large Progress Bar */}
                <div className="w-full bg-[#BBF49C] h-4 rounded-full overflow-hidden flex border border-[#EAEFE0]">
                  <div 
                    className="bg-[#1E4841] h-full rounded-full transition-all duration-500" 
                    style={{ width: `${activePlan.percent}%` }}
                  ></div>
                  <div 
                    className="bg-[#BBF49C] h-full rounded-r-full transition-all duration-500" 
                    style={{ width: `${100 - activePlan.percent}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center text-xs font-bold text-[#1E4841]">
                  <span>{activePlan.status}</span>
                  <span className="text-sm font-extrabold">{activePlan.percent}%</span>
                </div>

                {/* Details Card (Member, Due Date, Remaining) */}
                <div className="bg-white/60 rounded-[16px] p-3 border border-[#EAEFE0] flex flex-col gap-2.5">
                  
                  {/* Member Avatars */}
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-semibold text-[#888]">Member</span>
                    <div className="flex flex-col gap-1 items-end">
                      {activePlan.members.map((m, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <span className={`w-2.5 h-2.5 rounded-full ${idx === 0 ? 'bg-[#BBF49C]' : idx === 1 ? 'bg-[#A4E085]' : 'bg-[#1E4841]'}`}></span>
                          <span className="font-bold text-[#1E4841]">{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#EAEFE0] pt-2 flex justify-between items-center text-[10px]">
                    <span className="font-semibold text-[#888]">Due Date</span>
                    <span className="font-bold text-[#1E4841]">{activePlan.dueDate}</span>
                  </div>

                  <div className="border-t border-[#EAEFE0] pt-2 flex justify-between items-center text-[10px]">
                    <span className="font-semibold text-[#888]">Remaining</span>
                    <span className="font-bold text-[#1E4841]">{activePlan.remainingDays} days</span>
                  </div>

                </div>
              </div>

            </div>

            {/* SUB-COLUMN 2 (col-span-5): 1st Saving Tips Card, 2nd Balance Line Chart (Stack vertically) */}
            <div className="col-span-5 flex flex-col gap-3 justify-between">
              
              {/* 1. SAVING TIPS CARD (Placed FIRST at top as requested) */}
              <div className="bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs shrink-0">
                <h3 className="text-xs font-bold text-[#1E4841] mb-1.5">Saving Tips</h3>
                <ul className="text-[8.5px] text-[#555] flex flex-col gap-1 leading-relaxed font-medium">
                  <li className="flex items-start gap-1">
                    <span className="font-bold text-[#1E4841]">•</span>
                    <span><strong>Mission:</strong> Save <strong>$21 per day</strong> for <strong>95 days</strong> to meet goal.</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="font-bold text-[#1E4841]">•</span>
                    <span>Cut unnecessary subscriptions, save more.</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="font-bold text-[#1E4841]">•</span>
                    <span>Skip eating out twice a week.</span>
                  </li>
                  <li className="flex items-start gap-1">
                    <span className="font-bold text-[#1E4841]">•</span>
                    <span>Automate savings from paycheck.</span>
                  </li>
                </ul>
              </div>

              {/* 2. BALANCE LINE CHART (Placed directly BELOW Saving Tips, with mouse-animated gliding tooltip!) */}
              <div className="bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs flex-1 flex flex-col justify-between relative min-h-[175px]">
                
                <div className="flex justify-between items-center mb-1 shrink-0">
                  <h3 className="text-xs font-bold text-[#1E4841]">Balance</h3>
                  <button className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-full py-0.5 px-2.5 text-[8.5px] font-semibold text-[#1E4841] flex items-center gap-1 cursor-pointer hover:border-[#BBF49C]">
                    <span>This Year</span>
                    <ChevronDown size={9} className="text-[#888]" />
                  </button>
                </div>

                {/* Animated Interactive Line Chart Area */}
                <div className="w-full flex-1 relative pt-2">
                  
                  {/* Guidelines (-6K, 4.5K, 3K, 1.5K, 0) */}
                  <div className="absolute inset-0 flex flex-col justify-between text-[7px] text-[#CCC] pointer-events-none pr-1 py-1 font-medium">
                    <div className="border-b border-dashed border-[#F0F4E8] w-full flex justify-between"><span>6K</span></div>
                    <div className="border-b border-dashed border-[#F0F4E8] w-full flex justify-between"><span>4.5K</span></div>
                    <div className="border-b border-dashed border-[#F0F4E8] w-full flex justify-between"><span>3K</span></div>
                    <div className="border-b border-dashed border-[#F0F4E8] w-full flex justify-between"><span>1.5K</span></div>
                    <div className="w-full flex justify-between font-bold text-[#888]"><span>0</span></div>
                  </div>

                  {/* SVG Smooth Curve Line */}
                  <svg className="w-full h-20 overflow-visible relative z-10" viewBox="0 0 300 80">
                    <defs>
                      <linearGradient id="balanceGradAnimated" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#1E4841" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#1E4841" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    
                    {/* Fill Area */}
                    <path 
                      d="M 0 50 Q 25 65, 50 55 T 100 60 T 150 20 T 200 45 T 250 25 T 300 15 L 300 80 L 0 80 Z" 
                      fill="url(#balanceGradAnimated)"
                    />

                    {/* Stroke Curve */}
                    <path 
                      d="M 0 50 Q 25 65, 50 55 T 100 60 T 150 20 T 200 45 T 250 25 T 300 15" 
                      fill="none" 
                      stroke="#1E4841" 
                      strokeWidth="2.2" 
                    />

                    {/* Dynamic Moving Active Dot on Curve */}
                    <circle 
                      cx={currentBalanceData.x} 
                      cy={currentBalanceData.y} 
                      r="4" 
                      fill="#1E4841" 
                      stroke="#FFFFFF" 
                      strokeWidth="2" 
                      className="transition-all duration-300 ease-out"
                    />
                    <line 
                      x1={currentBalanceData.x} 
                      y1={currentBalanceData.y} 
                      x2={currentBalanceData.x} 
                      y2="80" 
                      stroke="#1E4841" 
                      strokeDasharray="2,2" 
                      strokeWidth="1.2" 
                      opacity="0.6" 
                      className="transition-all duration-300 ease-out"
                    />
                  </svg>

                  {/* Dynamic Animated Gliding Tooltip Callout Box */}
                  {(() => {
                    const idx = balanceMonthsData.findIndex(m => m.month === hoveredBalanceMonth);
                    const leftPercent = (idx / 11) * 82 + 5;

                    return (
                      <div 
                        className="absolute -top-1 bg-[#1E4841] text-white text-[8px] rounded-[8px] p-1.5 shadow-md z-30 font-mono text-center transition-all duration-300 ease-out pointer-events-none transform -translate-x-1/2"
                        style={{ left: `${leftPercent}%` }}
                      >
                        <p className="text-[7px] text-[#BBF49C] font-sans font-semibold">{currentBalanceData.month} 2028</p>
                        <p className="font-bold text-[9.5px]">${currentBalanceData.val.toLocaleString()}</p>
                      </div>
                    );
                  })()}

                  {/* Interactive Month Labels (Hover over any month to glide tooltip & dot!) */}
                  <div className="flex justify-between text-[7.5px] text-[#888] font-bold mt-1 px-1 relative z-20">
                    {balanceMonthsData.map(m => (
                      <span 
                        key={m.month} 
                        onMouseEnter={() => setHoveredBalanceMonth(m.month)}
                        className={`cursor-pointer transition-all duration-200 py-0.5 px-1 rounded-full ${
                          hoveredBalanceMonth === m.month 
                            ? 'text-[#1E4841] font-extrabold scale-110 bg-[#EBF4EC]' 
                            : 'hover:text-[#1E4841]'
                        }`}
                      >
                        {m.month}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* BOTTOM ROW: Full-Width Card Transactions Table (Placed directly below BOTH Vacation Fund & Balance Graph spanning col-span-9!) */}
          <div className="bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex-1 flex flex-col justify-between min-h-0">
            
            <div className="flex justify-between items-center mb-2.5 shrink-0">
              <h3 className="text-xs font-bold text-[#1E4841]">Transactions</h3>
              <button className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-full py-0.5 px-3 text-[9.5px] font-semibold text-[#1E4841] flex items-center gap-1 cursor-pointer">
                <span>This Month</span>
                <ChevronDown size={10} className="text-[#888]" />
              </button>
            </div>

            {/* Spacious Table Container */}
            <div className="w-full overflow-x-hidden flex-1">
              <table className="w-full text-left border-collapse table-auto align-middle">
                
                <thead>
                  <tr className="bg-[#EBF3EB] text-[9.5px] font-bold text-[#1E4841] rounded-[8px]">
                    <th className="w-[30%] py-2.5 pl-3 pr-2 align-middle rounded-l-[8px]">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Transaction Type</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[20%] py-2.5 px-2 align-middle">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Date & Time</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[15%] py-2.5 px-2 align-middle">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Amount</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                    <th className="w-[35%] py-2.5 pr-3 pl-2 align-middle rounded-r-[8px]">
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span>Brief Note</span> <ArrowUpDown size={9} />
                      </div>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {planTransactions.map((tx) => (
                    <tr key={tx.id} className="border-b border-[#F0F4E8]/80 last:border-none hover:bg-[#F9FBF8] transition-colors">
                      <td className="w-[30%] py-2.5 pl-3 pr-2 align-middle">
                        <div className="flex items-center gap-2.5">
                          <div className="w-6 h-6 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
                            <TrendingUp size={11} />
                          </div>
                          <span className="text-[10px] font-bold text-[#1E4841] truncate">{tx.type}</span>
                        </div>
                      </td>
                      <td className="w-[20%] py-2.5 px-2 align-middle text-[9px] text-[#666] font-medium whitespace-nowrap">
                        {tx.date}
                      </td>
                      <td className={`w-[15%] py-2.5 px-2 align-middle text-[10px] font-bold whitespace-nowrap ${tx.isPositive ? 'text-[#1E4841]' : 'text-[#E54D4D]'}`}>
                        {tx.amount}
                      </td>
                      <td className="w-[35%] py-2.5 pr-3 pl-2 align-middle text-[9px] text-[#666] italic truncate">
                        {tx.note}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>

        </div>

      </div>

      {/* Add Plan Modal Dialog */}
      {showAddPlanModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs flex items-center justify-center z-[2000]">
          <div className="bg-white rounded-[20px] p-5 w-full max-w-md border border-[#EAEFE0] shadow-xl relative animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[#1E4841] text-sm">Add New Saving Plan</h3>
              <button 
                onClick={() => setShowAddPlanModal(false)}
                className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] hover:bg-black/5 cursor-pointer"
              >
                <X size={13} />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setShowAddPlanModal(false); }} className="flex flex-col gap-3">
              <div>
                <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Plan Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Dream House Fund"
                  className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Target Amount ($)</label>
                  <input 
                    type="number" 
                    required
                    placeholder="10000"
                    className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Initial Saved ($)</label>
                  <input 
                    type="number" 
                    placeholder="1000"
                    className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Target Due Date</label>
                <input 
                  type="date" 
                  className="w-full bg-[#F4F6F0] rounded-[10px] px-3 py-2 text-xs text-[#1E4841] font-medium focus:outline-none"
                />
              </div>

              <div className="flex justify-end items-center gap-2 pt-2 mt-2 border-t border-[#F0F4E8]">
                <button 
                  type="button"
                  onClick={() => setShowAddPlanModal(false)}
                  className="px-4 py-1.5 text-xs font-semibold text-[#666] hover:text-[#1E4841] cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-5 py-2 bg-[#1E4841] text-white font-bold text-xs rounded-[10px] hover:bg-[#15342F] shadow-2xs cursor-pointer"
                >
                  Create Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </main>
  );
};

export default SavingPlansPage;
