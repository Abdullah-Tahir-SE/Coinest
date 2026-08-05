import React, { useState } from 'react';
import InsightDetailsPage from './InsightDetailsPage';
import {
  Search,
  Bell,
  MessageSquare,
  MoreHorizontal,
  TrendingUp,
  FileText,
  Bookmark,
  Share2,
  BookOpen,
  User,
  ChevronRight
} from 'lucide-react';

const categoryTags = [
  'All',
  'Stock Market',
  'Cryptocurrency',
  'Tax Planning',
  'Real Estate Investment',
  'Retirement',
  'Sustainable Investing',
  'Investment Strategies'
];

const trendingTags = [
  { id: 1, tag: '#StockMarket', category: 'Stock Market', count: '120 articles' },
  { id: 2, tag: '#CryptoInvesting', category: 'Cryptocurrency', count: '80 articles' },
  { id: 3, tag: '#TaxSavings', category: 'Tax Planning', count: '50 articles' },
  { id: 4, tag: '#RealEstate', category: 'Real Estate Investment', count: '90 articles' },
  { id: 5, tag: '#RetirementPlanning', category: 'Retirement', count: '60 articles' },
  { id: 6, tag: '#GreenInvesting', category: 'Sustainable Investing', count: '40 articles' },
];

const topAuthors = [
  { id: 1, name: 'Emily Watson', followers: '5K Followers' },
  { id: 2, name: 'Valentine Roze', followers: '4.5K Followers' },
  { id: 3, name: 'Sarah Lee', followers: '4K Followers' },
  { id: 4, name: 'Mark Thompson', followers: '3.5K Followers' },
  { id: 5, name: 'Jessica Green', followers: '3K Followers' },
];

const InsightsPage = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);

  if (selectedArticle) {
    return (
      <InsightDetailsPage
        article={selectedArticle}
        onBack={() => setSelectedArticle(null)}
      />
    );
  }

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-y-auto gap-4">
      
      {/* Top Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        
        {/* Search Input Bar */}
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search article you want"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#F4F6F0] rounded-full py-2 pl-4 pr-10 text-xs focus:outline-none placeholder:text-[#888] border-none font-medium"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#888]" size={14} />
        </div>

        {/* Top Right User Actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5">
              <MessageSquare size={13} />
            </div>
            <div className="w-7.5 h-7.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5 relative">
              <Bell size={13} />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#FF5252] rounded-full"></span>
            </div>
          </div>

          <div className="flex items-center gap-2 cursor-pointer pl-1">
            <span className="font-semibold text-xs text-[#1E4841]">Andrew Forbist</span>
            <div className="w-7.5 h-7.5 rounded-full bg-[#BBF49C] shrink-0"></div>
          </div>
        </div>
      </header>

      {/* Category Pills Bar (Horizontal Scroll / Filter Bar) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 shrink-0">
        {categoryTags.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`py-1.5 px-4 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
              activeCategory === cat
                ? 'bg-[#1E4841] text-white shadow-2xs'
                : 'bg-[#F4F6F0] text-[#555] hover:bg-[#EBF4EC] hover:text-[#1E4841]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 2-COLUMN MAIN CONTENT LAYOUT (Left ~70%, Right ~30%) */}
      <div className="grid grid-cols-12 gap-5 items-start flex-1 min-h-0">

        {/* LEFT COLUMN (col-span-8): Articles & Insights */}
        <div className="col-span-8 flex flex-col gap-5">
          
          {/* Section 1: Featured Articles & Recent Articles */}
          <div className="grid grid-cols-12 gap-4">
            
            {/* Left Sub-Column: Featured Articles (col-span-7 - 2 Cards Side-by-Side) */}
            <div className="col-span-7 flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-[#1E4841]">Featured Articles</h3>
                <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                  <MoreHorizontal size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Featured Card 1 */}
                <div 
                  onClick={() => setSelectedArticle({
                    title: 'Navigating Market Volatility in 2028',
                    author: 'Emily Watson',
                    category: 'Investment Strategies',
                    date: 'Sep 25, 2028',
                    subtitle: 'Explore expert strategies for safeguarding your portfolio against sudden market shifts.'
                  })}
                  className="group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-full h-36 rounded-[18px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 overflow-hidden flex items-center justify-center">
                      <BookOpen size={24} className="text-[#1E4841]/50" />
                    </div>
                    <span className="text-[9.5px] text-[#888] font-medium block mb-1">
                      Investment Strategies · Sep 25, 2028
                    </span>
                    <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors mb-1">
                      Navigating Market Volatility in 2028
                    </h4>
                    <p className="text-[10px] text-[#666] leading-relaxed line-clamp-2 mb-2 font-normal">
                      Explore expert strategies for safeguarding your portfolio against sudden market shifts.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <div className="w-4 h-4 rounded-full bg-[#BBF49C] shrink-0"></div>
                    <span className="text-[10px] font-semibold text-[#333]">Emily Watson</span>
                  </div>
                </div>

                {/* Featured Card 2 */}
                <div 
                  onClick={() => setSelectedArticle({
                    title: 'The Future of Cryptocurrency Investments',
                    author: 'Valentine Roze',
                    category: 'Cryptocurrency',
                    date: 'Sep 20, 2028',
                    subtitle: 'An in-depth look at the emerging trends and potential pitfalls in the cryptocurrency market.'
                  })}
                  className="group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="w-full h-36 rounded-[18px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 overflow-hidden flex items-center justify-center">
                      <TrendingUp size={24} className="text-[#1E4841]/50" />
                    </div>
                    <span className="text-[9.5px] text-[#888] font-medium block mb-1">
                      Cryptocurrency · Sep 20, 2028
                    </span>
                    <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors mb-1">
                      The Future of Cryptocurrency Investments
                    </h4>
                    <p className="text-[10px] text-[#666] leading-relaxed line-clamp-2 mb-2 font-normal">
                      An in-depth look at the emerging trends and potential pitfalls in the cryptocurrency market.
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <div className="w-4 h-4 rounded-full bg-[#BBF49C] shrink-0"></div>
                    <span className="text-[10px] font-semibold text-[#333]">Valentine Roze</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sub-Column: Recent Articles (col-span-5 - 3 Compact Vertical Rows) */}
            <div className="col-span-5 flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold text-[#1E4841]">Recent Articles</h3>
                <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                  <MoreHorizontal size={14} />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {/* Recent Row 1 */}
                <div className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-16 h-16 rounded-[14px] bg-[#E2E6DF] border border-[#D8DDD5] shrink-0 flex items-center justify-center">
                    <FileText size={18} className="text-[#1E4841]/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#BBF49C] shrink-0"></div>
                      <span className="text-[10px] font-semibold text-[#333]">Jessica Green</span>
                    </div>
                    <h4 className="text-[11px] font-bold text-[#1E4841] leading-tight truncate group-hover:text-[#2C524B] transition-colors mb-0.5">
                      The Impact of Global Events on St...
                    </h4>
                    <span className="text-[9px] text-[#888] font-medium block">
                      Stock Market · Sep 22
                    </span>
                  </div>
                </div>

                {/* Recent Row 2 */}
                <div className="flex items-center gap-3 group cursor-pointer pt-2 border-t border-[#F0F4E8]">
                  <div className="w-16 h-16 rounded-[14px] bg-[#E2E6DF] border border-[#D8DDD5] shrink-0 flex items-center justify-center">
                    <FileText size={18} className="text-[#1E4841]/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#BBF49C] shrink-0"></div>
                      <span className="text-[10px] font-semibold text-[#333]">Alex Reed</span>
                    </div>
                    <h4 className="text-[11px] font-bold text-[#1E4841] leading-tight truncate group-hover:text-[#2C524B] transition-colors mb-0.5">
                      Green Investing: Eco-Friendly Stocks...
                    </h4>
                    <span className="text-[9px] text-[#888] font-medium block">
                      Sustainable Investing · Sep 18
                    </span>
                  </div>
                </div>

                {/* Recent Row 3 */}
                <div className="flex items-center gap-3 group cursor-pointer pt-2 border-t border-[#F0F4E8]">
                  <div className="w-16 h-16 rounded-[14px] bg-[#E2E6DF] border border-[#D8DDD5] shrink-0 flex items-center justify-center">
                    <FileText size={18} className="text-[#1E4841]/50" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <div className="w-3.5 h-3.5 rounded-full bg-[#BBF49C] shrink-0"></div>
                      <span className="text-[10px] font-semibold text-[#333]">Linda Fisher</span>
                    </div>
                    <h4 className="text-[11px] font-bold text-[#1E4841] leading-tight truncate group-hover:text-[#2C524B] transition-colors mb-0.5">
                      Retirement Planning: How Much Is Enoug...
                    </h4>
                    <span className="text-[9px] text-[#888] font-medium block">
                      Retirement · Sep 10
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Section 2: Popular Insights (2 Horizontal Cards in Soft Green `#EBF4EC` Containers) */}
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-[#1E4841]">Popular Insights</h3>
              <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                <MoreHorizontal size={14} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              {/* Popular Card 1 */}
              <div className="bg-[#EBF4EC] p-3.5 rounded-[20px] border border-[#D4EBD0] flex gap-3.5 items-center group cursor-pointer hover:shadow-2xs transition-shadow">
                <div className="w-24 h-24 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] shrink-0 flex items-center justify-center">
                  <FileText size={22} className="text-[#1E4841]/60" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[9px] text-[#777] font-semibold block mb-0.5">
                    Real Estate Investment · Aug 15, 2028
                  </span>
                  <h4 className="text-xs font-bold text-[#1E4841] leading-tight truncate group-hover:text-[#2C524B] transition-colors mb-1">
                    Maximizing Returns from Real Est...
                  </h4>
                  <p className="text-[9.5px] text-[#555] leading-relaxed line-clamp-2 mb-1.5 font-normal">
                    Learn how to identify lucrative opportunities in the ever-evolving real estate sector.
                  </p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#BBF49C] shrink-0"></div>
                    <span className="text-[9.5px] font-bold text-[#333]">Sarah Lee</span>
                  </div>
                </div>
              </div>

              {/* Popular Card 2 */}
              <div className="bg-[#EBF4EC] p-3.5 rounded-[20px] border border-[#D4EBD0] flex gap-3.5 items-center group cursor-pointer hover:shadow-2xs transition-shadow">
                <div className="w-24 h-24 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] shrink-0 flex items-center justify-center">
                  <FileText size={22} className="text-[#1E4841]/60" />
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-[9px] text-[#777] font-semibold block mb-0.5">
                    Tax Planning · Aug 22, 2028
                  </span>
                  <h4 className="text-xs font-bold text-[#1E4841] leading-tight truncate group-hover:text-[#2C524B] transition-colors mb-1">
                    Effective Tax Strategies for Invest...
                  </h4>
                  <p className="text-[9.5px] text-[#555] leading-relaxed line-clamp-2 mb-1.5 font-normal">
                    Practical advice on optimizing your investment returns through strategic tax planning.
                  </p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-full bg-[#BBF49C] shrink-0"></div>
                    <span className="text-[9.5px] font-bold text-[#333]">Mark Thompson</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Recommended (4 Cards Grid) */}
          <div className="flex flex-col gap-2.5">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-[#1E4841]">Recommended</h3>
              <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                <MoreHorizontal size={14} />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {/* Rec 1 */}
              <div className="group cursor-pointer">
                <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
                  <FileText size={20} className="text-[#1E4841]/50" />
                </div>
                <span className="text-[9px] text-[#888] font-medium block mb-0.5">Bonds · Sep 23, 2028</span>
                <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
                  Understanding Bond Markets
                </h4>
              </div>

              {/* Rec 2 */}
              <div className="group cursor-pointer">
                <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
                  <FileText size={20} className="text-[#1E4841]/50" />
                </div>
                <span className="text-[9px] text-[#888] font-medium block mb-0.5">Personal Finance · Sep 19, 2028</span>
                <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
                  Personal Finance Management Tips
                </h4>
              </div>

              {/* Rec 3 */}
              <div className="group cursor-pointer">
                <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
                  <FileText size={20} className="text-[#1E4841]/50" />
                </div>
                <span className="text-[9px] text-[#888] font-medium block mb-0.5">Fintech · Sep 5, 2028</span>
                <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
                  Innovations in Banking Technology
                </h4>
              </div>

              {/* Rec 4 */}
              <div className="group cursor-pointer">
                <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
                  <FileText size={20} className="text-[#1E4841]/50" />
                </div>
                <span className="text-[9px] text-[#888] font-medium block mb-0.5">Mutual Funds · Sep 14, 2028</span>
                <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
                  The Rise of Index Funds
                </h4>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN (col-span-4): Trending Tags & Top Authors */}
        <div className="col-span-4 flex flex-col gap-5">
          
          {/* Widget 1: Trending Tags */}
          <div className="bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col gap-3">
            <div className="flex justify-between items-center pb-1 border-b border-[#F0F4E8]">
              <h3 className="text-xs font-bold text-[#1E4841]">Trending Tags</h3>
              <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                <MoreHorizontal size={14} />
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {trendingTags.map((item) => (
                <div key={item.id} className="flex justify-between items-baseline cursor-pointer group py-0.5">
                  <div>
                    <h4 className="text-xs font-bold text-[#1E4841] group-hover:text-[#2C524B] transition-colors">
                      {item.tag}
                    </h4>
                    <span className="text-[9.5px] text-[#888] font-medium">
                      {item.category} · {item.count}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-[#F4F6F0] rounded-full py-1.5 px-4 text-xs font-semibold text-[#1E4841] hover:bg-[#EBF4EC] transition-colors cursor-pointer w-full text-center mt-1">
              Show More
            </button>
          </div>

          {/* Widget 2: Top Author */}
          <div className="bg-white rounded-[20px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col gap-3">
            <div className="flex justify-between items-center pb-1 border-b border-[#F0F4E8]">
              <h3 className="text-xs font-bold text-[#1E4841]">Top Author</h3>
              <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                <MoreHorizontal size={14} />
              </button>
            </div>

            <div className="flex flex-col gap-2.5">
              {topAuthors.map((author) => (
                <div key={author.id} className="flex items-center gap-2.5 cursor-pointer group py-0.5">
                  <div className="w-7 h-7 rounded-full bg-[#BBF49C] shrink-0"></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#1E4841] truncate group-hover:text-[#2C524B] transition-colors">
                      {author.name}
                    </h4>
                    <span className="text-[9.5px] text-[#888] font-medium block">
                      {author.followers}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button className="bg-[#F4F6F0] rounded-full py-1.5 px-4 text-xs font-semibold text-[#1E4841] hover:bg-[#EBF4EC] transition-colors cursor-pointer w-full text-center mt-1">
              Show More
            </button>
          </div>

        </div>

      </div>

    </main>
  );
};

export default InsightsPage;
