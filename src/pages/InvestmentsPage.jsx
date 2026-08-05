import React, { useState } from 'react';
import {
  Search,
  Bell,
  MessageSquare,
  ChevronDown,
  ArrowUpDown,
  SlidersHorizontal,
  TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-[#1E3835] text-white px-3 py-2 rounded-xl shadow-lg text-xs font-medium border border-[#2D544F]">
        <p className="text-[10px] text-[#A0B498] font-semibold">{data.month} 2028</p>
        <p className="text-sm font-extrabold text-[#BBF49C] mt-0.5">
          ${data.val.toLocaleString()}.05
        </p>
      </div>
    );
  }
  return null;
};

const portfolioMonths = [
  { month: 'Jan', val: 10000, x1: 15, x2: 45, y: 60 },
  { month: 'Feb', val: 16000, x1: 45, x2: 75, y: 48 },
  { month: 'Mar', val: 13000, x1: 75, x2: 105, y: 54 },
  { month: 'Apr', val: 21000, x1: 105, x2: 135, y: 38 },
  { month: 'May', val: 8000, x1: 135, x2: 165, y: 65 },
  { month: 'Jun', val: 31675, x1: 165, x2: 195, y: 18 },
  { month: 'Jul', val: 24000, x1: 195, x2: 225, y: 33 },
  { month: 'Aug', val: 18500, x1: 225, x2: 255, y: 45 },
  { month: 'Sep', val: 26500, x1: 255, x2: 285, y: 28 },
  { month: 'Oct', val: 30000, x1: 285, x2: 315, y: 12 }
];

const profitYears = [
  { year: '2021', total: '$5,888.55', stocks: 1800, bonds: 1200, realEstate: 1500, mutual: 1388 },
  { year: '2022', total: '$6,511.50', stocks: 2100, bonds: 1400, realEstate: 1600, mutual: 1411 },
  { year: '2023', total: '$5,308.45', stocks: 1500, bonds: 1100, realEstate: 1400, mutual: 1308 },
  { year: '2024', total: '$7,432.15', stocks: 2600, bonds: 1600, realEstate: 1700, mutual: 1532 },
  { year: '2025', total: '$7,683.30', stocks: 2700, bonds: 1700, realEstate: 1750, mutual: 1533 },
  { year: '2026', total: '$8,924.00', stocks: 3200, bonds: 1900, realEstate: 2000, mutual: 1824 },
  { year: '2027', total: '$8,016.30', stocks: 2800, bonds: 1800, realEstate: 1800, mutual: 1616 },
  { year: '2028', total: '$10,780.40', stocks: 4200, bonds: 2300, realEstate: 2200, mutual: 2080 }
];

const watchlistData = [
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: '$3,204.50', change: '-0.45%', isPositive: false, logo: 'a.' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '$2,785.58', change: '+1.18%', isPositive: true, logo: 'G' },
  { symbol: 'TWTR', name: 'Twitter Inc.', price: '$899.41', change: '+2.30%', isPositive: true, logo: 'X' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: '$305.22', change: '+0.85%', isPositive: true, logo: '田' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: '$145.30', change: '+1.25%', isPositive: true, logo: '🍎' },
  { symbol: 'SPOT', name: 'Spotify', price: '$112.50', change: '-3.56%', isPositive: false, logo: '🎵' }
];

const portfolioTableData = [
  { symbol: 'AAPL', name: 'Apple Inc.', date: '2028-01-15', price: '$135.50', change: '+$10.00', isPositive: true, currentVal: '$145.50', logo: '🍎' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', date: '2028-02-20', price: '$280.00', change: '+$25.22', isPositive: true, currentVal: '$305.22', logo: '田' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', date: '2028-03-10', price: '$3,250.00', change: '-$45.50', isPositive: false, currentVal: '$3,204.50', logo: 'a.' },
  { symbol: 'TWTR', name: 'Twitter Inc.', date: '2028-04-05', price: '$870.00', change: '+$29.41', isPositive: true, currentVal: '$899.41', logo: 'X' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', date: '2028-05-08', price: '$2,700.00', change: '+$85.58', isPositive: true, currentVal: '$2,785.58', logo: 'G' },
  { symbol: 'SPOT', name: 'Spotify', date: '2028-05-15', price: '$110.80', change: '+$65.85', isPositive: true, currentVal: '$176.65', logo: '🎵' }
];

const InvestmentsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-3">

      {/* Top Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-lg font-bold text-[#1E4841]">Investments</h1>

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

      {/* TOP ROW: Portfolio Value (Stepped Line) & Profits (Stacked Bars) Grid */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch shrink-0">

        {/* Left Card: Portfolio Value (Stepped Line Chart - col-span-6) */}
        <div className="col-span-6 bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between relative min-h-[225px]">

          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xs font-bold text-[#1E4841] mb-1">Portfolio Value</h3>
              <p className="text-[7.5px] font-semibold text-[#888] uppercase tracking-wider">TOTAL VALUE</p>
              <div className="flex items-center gap-2 mt-0.5">
                <h2 className="text-lg font-extrabold text-[#1E4841] tracking-tight">$349,256<span className="text-xs font-bold text-[#666]">.45</span></h2>
                <span className="bg-[#BBF49C] text-[#1E4841] text-[8.5px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                  <TrendingUp size={9} /> 5.64%
                </span>
              </div>
              <p className="text-[8px] text-[#888] font-medium mt-0.5">+$19,698.06 from last 10 months</p>
            </div>

            <button className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-full py-0.5 px-2.5 text-[8.5px] font-semibold text-[#1E4841] flex items-center gap-1 cursor-pointer hover:border-[#BBF49C]">
              <span>Last 10 Months</span>
              <ChevronDown size={9} className="text-[#888]" />
            </button>
          </div>

          {/* Stepped Line Chart Display Area using Recharts */}
          <div className="w-full flex-1 relative pt-2 min-h-[145px]">
            <ResponsiveContainer width="100%" height={145}>
              <AreaChart data={portfolioMonths} margin={{ top: 10, right: 10, left: -22, bottom: 0 }}>
                <defs>
                  <linearGradient id="portfolioGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#BBF49C" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#BBF49C" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0F4E8" />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#888888', fontSize: 10, fontWeight: 500 }}
                  dy={4}
                />
                <YAxis
                  domain={[0, 40000]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#888888', fontSize: 9.5, fontWeight: 500 }}
                  tickFormatter={(v) => (v === 0 ? '0' : `${v / 1000}K`)}
                  ticks={[0, 10000, 20000, 30000, 40000]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="stepAfter"
                  dataKey="val"
                  stroke="#1E3835"
                  strokeWidth={2.5}
                  fill="url(#portfolioGrad)"
                  activeDot={{ r: 6, fill: '#1E3835', stroke: '#BBF49C', strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Right Card: Profits (Stacked Bars Chart - col-span-6) */}
        <div className="col-span-6 bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between relative min-h-[225px]">

          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-xs font-bold text-[#1E4841] mb-1">Profits</h3>
              <p className="text-[7.5px] font-semibold text-[#888] uppercase tracking-wider">TOTAL PROFITS</p>
              <div className="flex items-center gap-2 mt-0.5">
                <h2 className="text-lg font-extrabold text-[#1E4841] tracking-tight">$68,315<span className="text-xs font-bold text-[#666]">.00</span></h2>
                <span className="bg-[#BBF49C] text-[#1E4841] text-[8.5px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                  <TrendingUp size={9} /> 1.78%
                </span>
              </div>
              <p className="text-[8px] text-[#888] font-medium mt-0.5">+$1,216.01 from last year</p>
            </div>

            <div className="flex flex-col items-end gap-1.5">
              <button className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-full py-0.5 px-2.5 text-[8.5px] font-semibold text-[#1E4841] flex items-center gap-1 cursor-pointer hover:border-[#BBF49C]">
                <span>Last 8 Years</span>
                <ChevronDown size={9} className="text-[#888]" />
              </button>

              {/* Sub-Legend Row */}
              <div className="grid grid-cols-2 gap-x-2.5 gap-y-0.5 text-[7.5px] text-[#555] font-semibold">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-xs bg-[#1E4841]"></span> Stocks</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#BBF49C]"></span> Bonds</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#EDF7EA] border border-[#D5EAD0]"></span> Real Estate</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-xs bg-[#E5E8E2]"></span> Mutual Funds</span>
              </div>
            </div>
          </div>

          {/* Stacked Bar Chart for 8 Years (Exact match to target Picture 2) */}
          <div className="w-full flex-1 flex items-end justify-between pt-4 px-1 border-b border-[#F0F4E8] min-h-[140px]">
            {profitYears.map((item) => (
              <div key={item.year} className="flex flex-col items-center justify-end flex-1 group cursor-pointer">
                {/* Total Value text printed on top of each bar */}
                <span className="text-[7px] font-extrabold text-[#777] mb-1 group-hover:text-[#1E4841] transition-colors">{item.total}</span>

                {/* 4 Separated Stacked Segments */}
                <div className="w-8 md:w-9 flex flex-col items-center justify-end gap-[1.5px] transition-transform duration-200 group-hover:-translate-y-0.5">
                  {/* Stocks Segment (Dark Green) */}
                  <div className="w-full bg-[#1E4841] rounded-t-[3px]" style={{ height: `${(item.stocks / 4500) * 16}px`, minHeight: '6px' }}></div>
                  {/* Bonds Segment (Light Green) */}
                  <div className="w-full bg-[#BBF49C] rounded-[1px]" style={{ height: `${(item.bonds / 4500) * 16}px`, minHeight: '6px' }}></div>
                  {/* Real Estate Segment (Light Translucent Green) */}
                  <div className="w-full bg-[#EDF7EA] border border-[#D5EAD0] rounded-[1px]" style={{ height: `${(item.realEstate / 4500) * 20}px`, minHeight: '8px' }}></div>
                  {/* Mutual Funds Segment (Light Grey) */}
                  <div className="w-full bg-[#E5E8E2] rounded-b-[3px]" style={{ height: `${(item.mutual / 4500) * 26}px`, minHeight: '12px' }}></div>
                </div>

                <span className="text-[8.5px] font-bold text-[#888] mt-1.5 group-hover:text-[#1E4841] transition-colors">{item.year}</span>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* BOTTOM ROW: Watchlist (col-span-3), Assets Allocation (col-span-4), My Portfolio Table (col-span-5) */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch flex-1 min-h-0">

        {/* CARD 1: Watchlist (~22% width / col-span-3) */}
        <div className="col-span-3 bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between h-full min-h-0">

          <div>
            <div className="flex justify-between items-center mb-2.5">
              <h3 className="text-xs font-bold text-[#1E4841]">Watchlist</h3>
              <button className="text-[9px] font-bold text-[#1E4841] hover:opacity-80 cursor-pointer">View All</button>
            </div>

            {/* Vertical Ticker List */}
            <div className="flex flex-col gap-2">
              {watchlistData.map((item) => (
                <div key={item.symbol} className="flex justify-between items-center p-1.5 rounded-[12px] hover:bg-[#F9FBF8] transition-colors">
                  <div className="flex items-center gap-2">
                    <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] font-extrabold text-[10px] shrink-0">
                      {item.logo}
                    </div>
                    <div>
                      <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight">{item.symbol}</p>
                      <p className="text-[7.5px] text-[#888] font-medium leading-tight max-w-[70px] truncate">{item.name}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight">{item.price}</p>
                    <span className={`text-[7.5px] font-bold px-1.5 py-0.2 rounded-full inline-block mt-0.5 ${item.isPositive ? 'bg-[#BBF49C] text-[#1E4841]' : 'bg-[#FDE8E8] text-[#E54D4D]'
                      }`}>
                      {item.change}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* CARD 2: Assets Allocation (~28% width / col-span-4) */}
        <div className="col-span-4 bg-white rounded-[24px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between h-full">

          <div className="flex flex-col h-full justify-between">
            <div className="flex justify-between items-center mb-1">
              <h3 className="text-sm font-bold text-[#1E4841]">Assets</h3>
              <button className="bg-transparent border-none py-0.5 px-1 text-xs font-normal text-[#1E4841] flex items-center gap-1 cursor-pointer hover:opacity-80">
                <span>Today</span>
                <ChevronDown size={11} className="text-[#1E4841]" />
              </button>
            </div>

            {/* Professional High-Dome Semi-Circle Donut / Gauge Chart */}
            <div className="flex flex-col items-center justify-center my-1 relative py-1">
              <svg className="w-56 h-32 overflow-visible" viewBox="0 0 100 60">
                {/* Gauge Arc segments with spacious dome height & clean gaps */}
                <path d="M 11.30 47.25 A 39 39 0 0 1 42.56 13.75" fill="none" stroke="#1E4841" strokeWidth="8.5" strokeLinecap="round" />
                <path d="M 54.08 13.21 A 39 39 0 0 1 71.24 19.30" fill="none" stroke="#B4F583" strokeWidth="8.5" strokeLinecap="round" />
                <path d="M 79.88 26.93 A 39 39 0 0 1 86.41 38.02" fill="none" stroke="#D4EBD0" strokeWidth="8.5" strokeLinecap="round" />
                <path d="M 88.90 49.28 A 39 39 0 0 1 88.99 51.32" fill="none" stroke="#E2E6DF" strokeWidth="8.5" strokeLinecap="round" />
              </svg>

              {/* Center Total Assets Overlay comfortably inside dome */}
              <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none w-full">
                <p className="text-[10.5px] text-[#666666] font-medium leading-none mb-1">Total Assets</p>
                <h2 className="text-2xl font-extrabold text-[#1E4841] tracking-tight leading-none mb-1.5">$500,000</h2>
                <p className="text-[9.5px] font-medium leading-none">
                  <span className="font-bold text-[#1E4841]">+5%</span> <span className="text-[#666666]">compared to last year</span>
                </p>
              </div>
            </div>

            {/* Allocation Breakdown List with Stacked Data Formatting */}
            <div className="flex flex-col gap-3.5 pt-3 border-t border-[#F0F4E8] mt-1">
              {[
                { label: 'Stocks', percent: '55%', val: '$275,000', color: 'bg-[#1E4841]' },
                { label: 'Bonds', percent: '20%', val: '$100,000', color: 'bg-[#B4F583]' },
                { label: 'Real Estate', percent: '15%', val: '$75,000', color: 'bg-[#D4EBD0]' },
                { label: 'Mutual Funds', percent: '10%', val: '$50,000', color: 'bg-[#E2E6DF]' }
              ].map(item => (
                <div key={item.label} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-7 rounded-[4px] ${item.color} block shrink-0`}></span>
                    <span className="font-semibold text-xs text-[#1E4841]">{item.label}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="font-bold text-xs text-[#1E4841] leading-tight">{item.percent}</span>
                    <span className="text-[10.5px] text-[#888888] font-normal leading-tight mt-0.5">{item.val}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* CARD 3: My Portfolio Table (~50% width / col-span-5) */}
        <div className="col-span-5 bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs flex-1 flex flex-col justify-between min-h-0">

          <div className="flex justify-between items-center mb-2 shrink-0">
            <h3 className="text-xs font-bold text-[#1E4841]">My Portfolio</h3>

            <div className="flex items-center gap-2">
              <button className="bg-[#F4F6F0] border border-[#EAEFE0] rounded-full py-0.5 px-2.5 text-[8.5px] font-semibold text-[#1E4841] flex items-center gap-1 cursor-pointer">
                <span>This Month</span>
                <ChevronDown size={9} className="text-[#888]" />
              </button>
              <div className="w-6 h-6 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5">
                <SlidersHorizontal size={11} />
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="w-full overflow-x-hidden flex-1">
            <table className="w-full text-left border-collapse table-auto align-middle">

              <thead>
                <tr className="bg-[#EBF3EB] text-[9px] font-bold text-[#1E4841] rounded-[8px]">
                  <th className="py-2 pl-2 px-1.5 align-middle rounded-l-[8px]">
                    <div className="flex items-center gap-1 cursor-pointer">
                      <span>Stock Symbol</span> <ArrowUpDown size={9} />
                    </div>
                  </th>
                  <th className="py-2 px-1.5 align-middle">
                    <div className="flex items-center gap-1 cursor-pointer">
                      <span>Invest Date</span> <ArrowUpDown size={9} />
                    </div>
                  </th>
                  <th className="py-2 px-1.5 align-middle">
                    <div className="flex items-center gap-1 cursor-pointer">
                      <span>Price</span> <ArrowUpDown size={9} />
                    </div>
                  </th>
                  <th className="py-2 px-1.5 align-middle">
                    <div className="flex items-center gap-1 cursor-pointer">
                      <span>Change</span> <ArrowUpDown size={9} />
                    </div>
                  </th>
                  <th className="py-2 pr-2.5 px-1.5 text-right align-middle rounded-r-[8px]">
                    <div className="flex items-center justify-end gap-1 cursor-pointer">
                      <span>Current Value</span> <ArrowUpDown size={9} />
                    </div>
                  </th>
                </tr>
              </thead>

              <tbody>
                {portfolioTableData.map((row) => (
                  <tr key={row.symbol} className="border-b border-[#F0F4E8]/80 last:border-none hover:bg-[#F9FBF8] transition-colors">
                    <td className="py-2 pl-2 px-1.5 align-middle">
                      <div className="flex items-center gap-2">
                        <div className="w-5.5 h-5.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] font-bold text-[9px] shrink-0">
                          {row.logo}
                        </div>
                        <div>
                          <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight">{row.symbol}</p>
                          <p className="text-[7.5px] text-[#888] font-medium leading-tight truncate">{row.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2 px-1.5 align-middle text-[8.5px] text-[#666] font-medium whitespace-nowrap">
                      {row.date}
                    </td>
                    <td className="py-2 px-1.5 align-middle text-[9px] font-bold text-[#1E4841] whitespace-nowrap">
                      {row.price}
                    </td>
                    <td className={`py-2 px-1.5 align-middle text-[9px] font-bold whitespace-nowrap ${row.isPositive ? 'text-[#1E4841]' : 'text-[#E54D4D]'}`}>
                      {row.change}
                    </td>
                    <td className="py-2 pr-2.5 px-1.5 text-right align-middle text-[9.5px] font-bold text-[#1E4841] whitespace-nowrap">
                      {row.currentVal}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>

      </div>

    </main>
  );
};

export default InvestmentsPage;
