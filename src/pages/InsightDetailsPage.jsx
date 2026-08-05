import React, { useState } from 'react';
import {
  Search,
  Bell,
  MessageSquare,
  ArrowLeft,
  Link as LinkIcon,
  Share2,
  MoreHorizontal,
  BookOpen,
  FileText
} from 'lucide-react';

const InsightDetailsPage = ({ article, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const currentArticle = article || {
    title: 'The Rise of Index Funds',
    subtitle: 'An exploration of how index funds have become a dominant investment choice for both novice and experienced investors due to their simplicity, lower costs, and competitive returns.',
    author: 'Alex Reed',
    category: 'Mutual Funds',
    date: 'September 14, 2028'
  };

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-y-auto gap-4">
      
      {/* Top Header Bar with Back Button */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="w-8 h-8 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#1E4841] hover:bg-[#EBF4EC] cursor-pointer transition-colors border border-[#EAEFE0]"
          >
            <ArrowLeft size={14} />
          </button>
          <h1 className="text-lg font-bold text-[#1E4841]">Insight Details</h1>
        </div>

        <div className="flex items-center gap-3">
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

      {/* ARTICLE HEADER & METADATA SECTION */}
      <div className="text-center max-w-3xl mx-auto py-2 shrink-0">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#1E4841] tracking-tight mb-2">
          {currentArticle.title}
        </h2>
        <p className="text-xs text-[#666] leading-relaxed mb-3">
          {currentArticle.subtitle}
        </p>
        
        {/* Author Meta Row */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#1E4841]">
          <div className="w-5 h-5 rounded-full bg-[#BBF49C] shrink-0"></div>
          <span>{currentArticle.author}</span>
          <span className="text-[#888] font-normal">•</span>
          <span className="text-[#666] font-medium">{currentArticle.category}</span>
          <span className="text-[#888] font-normal">•</span>
          <span className="text-[#888] font-medium">{currentArticle.date}</span>
        </div>
      </div>

      {/* TOP LARGE BANNER PLACEHOLDER AREA (~440px Height) */}
      <div className="w-full h-[380px] md:h-[440px] rounded-[24px] bg-[#E2E6DF] border border-[#D8DDD5] flex items-center justify-center relative overflow-hidden shrink-0 shadow-2xs">
        <div className="w-20 h-20 rounded-full bg-white/70 backdrop-blur-xs flex items-center justify-center text-[#1E4841] shadow-md">
          <BookOpen size={40} />
        </div>
      </div>

      {/* 2-COLUMN MAIN DETAIL VIEW LAYOUT */}
      <div className="grid grid-cols-12 gap-6 items-start flex-1 min-h-0">

        {/* LEFT COLUMN (col-span-8): Main Article Content */}
        <div className="col-span-8 bg-white rounded-[24px] p-6 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between">
          <div className="prose prose-sm max-w-none text-[#333] space-y-4">
            
            <p className="text-xs leading-relaxed text-[#444]">
              Index funds have gained immense popularity as investment vehicles over the past two decades. Their appeal lies in the simplicity and effectiveness they offer, making them a favored choice among both new and seasoned investors.
            </p>

            <h3 className="text-sm font-bold text-[#1E4841] pt-1">The Appeal of Index Funds</h3>
            <p className="text-xs leading-relaxed text-[#444]">
              Unlike actively managed funds that attempt to beat the market by selecting a variety of stocks, index funds follow a passive investment strategy. They simply track a predefined basket of stocks that represent a particular market index, such as the S&P 500 or the NASDAQ. This method offers several inherent advantages:
            </p>

            <ul className="list-disc pl-4 text-xs space-y-2 text-[#444] leading-relaxed">
              <li>
                <strong className="text-[#1E4841]">Low Cost:</strong> Index funds typically have lower expense ratios than actively managed funds because they require less management effort. The reduced cost is a critical factor that directly improves investor returns over time.
              </li>
              <li>
                <strong className="text-[#1E4841]">Transparency:</strong> Investors know exactly which assets are held by an index fund, providing greater transparency compared to the often opaque strategies employed by active fund managers.
              </li>
              <li>
                <strong className="text-[#1E4841]">Tax Efficiency:</strong> By trading less frequently, index funds generate fewer capital gains distributions, which can be advantageous from a tax perspective.
              </li>
            </ul>

            <h3 className="text-sm font-bold text-[#1E4841] pt-1">Performance Comparison</h3>
            <p className="text-xs leading-relaxed text-[#444]">
              Numerous studies have shown that index funds consistently outperform a large portion of actively managed funds over long periods. According to the S&P Indices Versus Active (SPIVA) reports, over the last 15 years, more than 80% of active fund managers failed to beat their respective benchmarks. This has progressively driven investors toward the more predictable performance of index funds.
            </p>

            <h3 className="text-sm font-bold text-[#1E4841] pt-1">Investor Behavior and Market Trends</h3>
            <p className="text-xs leading-relaxed text-[#444]">
              The rise of index funds also reflects a broader shift in investor behavior, where there is an increasing preference for investment options that are easy to understand and manage. This trend is coupled with the growing availability of financial information and online trading platforms that encourage a more hands-off approach to investing.
            </p>

            <h3 className="text-sm font-bold text-[#1E4841] pt-1">Conclusion</h3>
            <p className="text-xs leading-relaxed text-[#444]">
              As the financial landscape continues to evolve, the simplicity and effectiveness of index funds make them a compelling choice for those looking to build long-term wealth. Their ability to offer market-matching performance at a fraction of the cost of actively managed funds ensures they will remain a significant part of the investment conversation for years to come.
            </p>

            {/* Soft Green Quote / Highlight Callout Box */}
            <div className="bg-[#EBF4EC] p-4 rounded-[18px] border border-[#D4EBD0] my-4 text-center">
              <p className="text-xs font-bold text-[#1E4841] italic">
                "Index funds are the most sensible equity investment for the great majority of investors"
              </p>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN (col-span-4): Table of Contents, Share, Tags */}
        <div className="col-span-4 flex flex-col gap-4">
          
          {/* Table of Contents / Outline */}
          <div className="bg-white rounded-[24px] p-4 border border-[#EAEFE0] shadow-2xs">
            <h3 className="text-xs font-bold text-[#1E4841] mb-2.5">Table of Contents</h3>
            <div className="flex flex-col gap-2 text-xs font-semibold text-[#555]">
              <a href="#intro" className="hover:text-[#1E4841] transition-colors">Introduction</a>
              <a href="#appeal" className="hover:text-[#1E4841] transition-colors">The Appeal of Index Funds</a>
              <a href="#comparison" className="hover:text-[#1E4841] transition-colors">Performance Comparison</a>
              <a href="#trends" className="hover:text-[#1E4841] transition-colors">Investor Behavior and Market Trends</a>
              <a href="#conclusion" className="hover:text-[#1E4841] transition-colors">Conclusion</a>
            </div>
          </div>

          {/* Share Widget */}
          <div className="bg-white rounded-[24px] p-4 border border-[#EAEFE0] shadow-2xs">
            <h3 className="text-xs font-bold text-[#1E4841] mb-3">Share</h3>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#EBF4EC] border border-[#D4EBD0] flex items-center justify-center text-[#1E4841] cursor-pointer hover:bg-[#BBF49C] transition-colors">
                <LinkIcon size={14} />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#EBF4EC] border border-[#D4EBD0] flex items-center justify-center text-[#1E4841] cursor-pointer hover:bg-[#BBF49C] transition-colors">
                <Share2 size={14} />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#EBF4EC] border border-[#D4EBD0] flex items-center justify-center text-[#1E4841] font-bold text-xs cursor-pointer hover:bg-[#BBF49C] transition-colors">
                in
              </div>
              <div className="w-8 h-8 rounded-full bg-[#EBF4EC] border border-[#D4EBD0] flex items-center justify-center text-[#1E4841] font-bold text-xs cursor-pointer hover:bg-[#BBF49C] transition-colors">
                X
              </div>
            </div>
          </div>

          {/* Tags Widget */}
          <div className="bg-white rounded-[24px] p-4 border border-[#EAEFE0] shadow-2xs">
            <h3 className="text-xs font-bold text-[#1E4841] mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#EBF4EC] text-[#1E4841] font-semibold text-[10px] px-3 py-1 rounded-full border border-[#D4EBD0] cursor-pointer hover:bg-[#BBF49C]">
                #IndexFunds
              </span>
              <span className="bg-[#EBF4EC] text-[#1E4841] font-semibold text-[10px] px-3 py-1 rounded-full border border-[#D4EBD0] cursor-pointer hover:bg-[#BBF49C]">
                #MutualFunds
              </span>
              <span className="bg-[#EBF4EC] text-[#1E4841] font-semibold text-[10px] px-3 py-1 rounded-full border border-[#D4EBD0] cursor-pointer hover:bg-[#BBF49C]">
                #Investing
              </span>
              <span className="bg-[#EBF4EC] text-[#1E4841] font-semibold text-[10px] px-3 py-1 rounded-full border border-[#D4EBD0] cursor-pointer hover:bg-[#BBF49C]">
                #PassiveInvesting
              </span>
              <span className="bg-[#EBF4EC] text-[#1E4841] font-semibold text-[10px] px-3 py-1 rounded-full border border-[#D4EBD0] cursor-pointer hover:bg-[#BBF49C]">
                #FinancialPlanning
              </span>
            </div>
          </div>

        </div>

      </div>

      {/* BOTTOM SECTION: Related Contents (4 Cards Grid) */}
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-[#1E4841]">Related Contents</h3>
          <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
            <MoreHorizontal size={14} />
          </button>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {/* Card 1 */}
          <div className="group cursor-pointer">
            <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
              <FileText size={20} className="text-[#1E4841]/50" />
            </div>
            <span className="text-[9px] text-[#888] font-medium block mb-0.5">Investment Strategies</span>
            <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
              Diversifying Your Portfolio
            </h4>
          </div>

          {/* Card 2 */}
          <div className="group cursor-pointer">
            <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
              <FileText size={20} className="text-[#1E4841]/50" />
            </div>
            <span className="text-[9px] text-[#888] font-medium block mb-0.5">Personal Finance</span>
            <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
              Understanding Mutual Fund Fees
            </h4>
          </div>

          {/* Card 3 */}
          <div className="group cursor-pointer">
            <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
              <FileText size={20} className="text-[#1E4841]/50" />
            </div>
            <span className="text-[9px] text-[#888] font-medium block mb-0.5">Investment Philosophy</span>
            <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
              The Benefits of Passive Investing
            </h4>
          </div>

          {/* Card 4 */}
          <div className="group cursor-pointer">
            <div className="w-full h-28 rounded-[16px] bg-[#E2E6DF] border border-[#D8DDD5] mb-2 flex items-center justify-center">
              <FileText size={20} className="text-[#1E4841]/50" />
            </div>
            <span className="text-[9px] text-[#888] font-medium block mb-0.5">Mutual Funds</span>
            <h4 className="text-xs font-bold text-[#1E4841] leading-snug group-hover:text-[#2C524B] transition-colors">
              How to Choose the Right Index Fund
            </h4>
          </div>
        </div>
      </div>

    </main>
  );
};

export default InsightDetailsPage;
