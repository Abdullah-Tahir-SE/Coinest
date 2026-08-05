import React, { useState } from 'react';
import PromoDetailsPage from './PromoDetailsPage';
import {
  Search,
  Bell,
  MessageSquare,
  ChevronDown,
  SlidersHorizontal,
  Plus,
  CreditCard,
  Gift,
  TrendingUp,
  Home,
  PiggyBank,
  Plane,
  Car,
  ShoppingBag,
  Shield,
  FileCheck,
  Calculator,
  Dumbbell,
  ArrowUpDown
} from 'lucide-react';

const promoCardsData = [
  {
    id: 1,
    title: 'Exclusive Credit Card Offer',
    desc: 'Apply for our new Platinum Rewards Card and enjoy a 0% introductory APR for the first 18 months.',
    date: 'Valid from: Oct 1, 2028',
    icon: CreditCard,
    badge: '0% APR'
  },
  {
    id: 2,
    title: 'Referral Bonus Boost',
    desc: 'Refer a friend to join Coinest and both receive a $50 bonus when they sign up and make their first transfer.',
    date: 'Valid Through: Nov 24, 2028',
    icon: Gift,
    badge: '$50 Bonus'
  },
  {
    id: 3,
    title: 'Investment Account Bonus',
    desc: 'Open an investment account with us and get a $100 bonus when you deposit $5,000 within the first 30 days.',
    date: 'Start Date: Oct 10, 2028',
    icon: TrendingUp,
    badge: '$100 Bonus'
  },
  {
    id: 4,
    title: 'Mortgage Refinancing Deal',
    desc: 'Refinance your mortgage with us and get $500 off closing costs plus an exclusive low rate.',
    date: 'Offer Ends: Dec 31, 2028',
    icon: Home,
    badge: '$500 Off'
  },
  {
    id: 5,
    title: 'High-Yield Savings Account',
    desc: 'Open a high-yield savings account today and earn an APY of 2.5% on your deposits. One of the best rates!',
    date: 'Offer Available: Starting Oct 15, 2028',
    icon: PiggyBank,
    badge: '2.5% APY'
  },
  {
    id: 6,
    title: 'Travel Rewards Special',
    desc: 'Book your next trip through our portal and earn triple points on all travel-related purchases.',
    date: 'Promotion Runs: Nov 1 - Nov 30, 2028',
    icon: Plane,
    badge: '3x Points'
  },
  {
    id: 7,
    title: 'Auto Loan Discount',
    desc: 'Get a 0.5% rate reduction on auto loans when you apply this month.',
    date: 'End Date: Oct 31, 2028',
    icon: Car,
    badge: '-0.5% Rate'
  },
  {
    id: 8,
    title: 'Cash Back Shopping Event',
    desc: 'Earn 5% cash back on all purchases at select retailers this weekend only.',
    date: 'Event Date: Oct 5-7, 2028',
    icon: ShoppingBag,
    badge: '5% Cash Back'
  },
  {
    id: 9,
    title: 'Retirement Planning Bonus',
    desc: 'Schedule a free consultation for retirement planning and receive a personalized investment roadmap.',
    date: 'Available Until: Dec 15, 2028',
    icon: Shield,
    badge: 'Free Session'
  },
  {
    id: 10,
    title: 'Insurance Discount Offer',
    desc: 'Bundle home and auto insurance and save up to 20% on your premiums.',
    date: 'Valid from: Nov 15, 2028',
    icon: FileCheck,
    badge: '20% Discount'
  },
  {
    id: 11,
    title: 'Tax Preparation Services',
    desc: 'Use our professional tax filing services and get 15% off your tax preparation fees.',
    date: 'Service Available: Jan 1 - Apr 15, 2029',
    icon: Calculator,
    badge: '15% Off'
  },
  {
    id: 12,
    title: 'Fitness Membership Rebate',
    desc: 'Join a participating gym and get up to $200 back as part of our wellness incentive program.',
    date: 'Rebate Valid: Jan 1 - Mar 31, 2029',
    icon: Dumbbell,
    badge: '$200 Rebate'
  }
];

const PromosPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPromo, setSelectedPromo] = useState(null);

  if (selectedPromo) {
    return (
      <PromoDetailsPage 
        promo={selectedPromo} 
        onBack={() => setSelectedPromo(null)} 
      />
    );
  }

  const filteredPromos = promoCardsData.filter(promo =>
    promo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    promo.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-y-auto gap-4">
      
      {/* Top Header Bar */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-lg font-bold text-[#1E4841]">Promos</h1>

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

      {/* Filter Bar Controls & Actions (Matching Reference Mockup 31. Promos - Desktop) */}
      <div className="flex justify-between items-center gap-3 shrink-0">
        <div className="flex items-center gap-2.5 flex-1 max-w-2xl">
          
          {/* Search Promo Input */}
          <div className="relative flex-1 max-w-xs">
            <input
              type="text"
              placeholder="Search promo"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#F4F6F0] rounded-full py-1.5 pl-3.5 pr-8 text-xs focus:outline-none placeholder:text-[#888] border-none font-medium"
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888]" size={12} />
          </div>

          {/* Filter Dropdown */}
          <button className="bg-white border border-[#EAEFE0] rounded-full py-1.5 px-3 text-xs font-medium text-[#1E4841] flex items-center gap-1.5 cursor-pointer hover:bg-[#F4F6F0] transition-colors">
            <SlidersHorizontal size={12} className="text-[#888]" />
            <span>Filter</span>
            <ChevronDown size={11} className="text-[#888]" />
          </button>

          {/* Sort By Dropdown */}
          <button className="bg-[#1E4841] text-white border border-[#1E4841] rounded-full py-1.5 px-3 text-xs font-medium flex items-center gap-1.5 cursor-pointer hover:opacity-90 transition-colors">
            <ArrowUpDown size={12} className="text-[#BBF49C]" />
            <span>Sort By</span>
            <ChevronDown size={11} className="text-[#BBF49C]" />
          </button>
        </div>

        {/* Primary CTA Button (Add Promo) */}
        <button className="bg-[#1E4841] text-white font-bold text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer shadow-2xs">
          <span>Add Promo</span>
        </button>
      </div>

      {/* MAIN PROMOS GRID (4 Columns x 3 Rows = 12 Cards Total - Matching Mockup 31) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch flex-1 min-h-0">
        {filteredPromos.map((promo) => {
          const IconComp = promo.icon;
          return (
            <div
              key={promo.id}
              onClick={() => setSelectedPromo(promo)}
              className="bg-white rounded-[20px] p-3.5 border border-[#EAEFE0] shadow-2xs hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                {/* Top Soft Grey Placeholder Banner Area (~140px Height) */}
                <div className="w-full h-36 rounded-[14px] bg-[#E2E6DF] flex items-center justify-center relative overflow-hidden mb-3 border border-[#D8DDD5]">
                  <div className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-xs flex items-center justify-center text-[#1E4841] shadow-2xs">
                    <IconComp size={20} />
                  </div>
                  <span className="absolute top-2.5 right-2.5 bg-[#1E4841] text-[#BBF49C] text-[8.5px] font-extrabold px-2 py-0.5 rounded-full">
                    {promo.badge}
                  </span>
                </div>

                {/* Card Title & Teaser Description */}
                <h3 className="text-sm font-bold text-[#1E4841] mb-1.5 leading-tight group-hover:text-[#2C524B] transition-colors">
                  {promo.title}
                </h3>
                <p className="text-[10.5px] text-[#666] leading-relaxed line-clamp-3 mb-2 font-normal">
                  {promo.desc}
                </p>
              </div>

              {/* Card Footer Validity Date */}
              <div className="pt-2 border-t border-[#F0F4E8] mt-2">
                <span className="text-[9.5px] text-[#888] font-semibold block">
                  {promo.date}
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </main>
  );
};

export default PromosPage;
