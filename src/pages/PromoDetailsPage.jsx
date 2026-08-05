import React, { useState } from 'react';
import {
  Search,
  Bell,
  MessageSquare,
  ArrowLeft,
  Link as LinkIcon,
  Share2,
  Copy,
  Check,
  MoreHorizontal,
  CreditCard,
  Plane,
  Home,
  Car
} from 'lucide-react';

const PromoDetailsPage = ({ promo, onBack }) => {
  const [copiedCode1, setCopiedCode1] = useState(false);
  const [copiedCode2, setCopiedCode2] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const currentPromo = promo || {
    id: 6,
    title: 'Travel Rewards Special',
    desc: 'Earn triple points on all travel-related purchases when booking through our exclusive partner portals.',
    date: 'Nov 1 - Nov 30, 2028',
    usagePeriod: 'During the promo period and completed by March 31, 2029',
    minTransaction: '$300',
    badge: '3x Points',
    icon: Plane
  };

  const handleCopy = (code, setCopied) => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
          <h1 className="text-lg font-bold text-[#1E4841]">Promo Details</h1>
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

      {/* TOP LARGE BANNER PLACEHOLDER AREA (~900px Height - Doubled Size) */}
      <div className="w-full h-[800px] md:h-[900px] rounded-[24px] bg-[#E2E6DF] border border-[#D8DDD5] flex items-center justify-center relative overflow-hidden shrink-0 shadow-2xs">
        <div className="w-32 h-32 rounded-full bg-white/70 backdrop-blur-xs flex items-center justify-center text-[#1E4841] shadow-md">
          <Plane size={64} />
        </div>
        <span className="absolute top-6 right-6 bg-[#1E4841] text-[#BBF49C] text-sm font-extrabold px-4 py-2 rounded-full shadow-sm">
          {currentPromo.badge}
        </span>
      </div>

      {/* 2-COLUMN MAIN DETAIL VIEW LAYOUT */}
      <div className="grid grid-cols-12 gap-5 items-start flex-1 min-h-0">

        {/* LEFT COLUMN (~70% Width / col-span-8): Main Detail Body */}
        <div className="col-span-8 bg-white rounded-[24px] p-6 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between">
          <div>
            
            {/* Promo Title */}
            <h2 className="text-xl md:text-2xl font-extrabold text-[#1E4841] tracking-tight mb-4">
              {currentPromo.title}
            </h2>

            {/* Key Metadata Table / Info Grid */}
            <div className="flex flex-col gap-2.5 text-xs pb-4 border-b border-[#F0F4E8] mb-5 font-sans">
              <div className="flex items-baseline">
                <span className="text-[#888] font-medium w-40 shrink-0">Promo Period</span>
                <span className="text-[#1E4841] font-semibold">{currentPromo.date || 'Nov 1 - Nov 30, 2028'}</span>
              </div>
              <div className="flex items-baseline">
                <span className="text-[#888] font-medium w-40 shrink-0">Usage Period</span>
                <span className="text-[#1E4841] font-semibold">{currentPromo.usagePeriod || 'During the promo period and completed by March 31, 2029'}</span>
              </div>
              <div className="flex items-baseline">
                <span className="text-[#888] font-medium w-40 shrink-0">Minimum Transaction</span>
                <span className="text-[#1E4841] font-semibold">{currentPromo.minTransaction || '$300'}</span>
              </div>
            </div>

            {/* About Section */}
            <div className="mb-5">
              <h3 className="text-xs font-bold text-[#1E4841] mb-1.5">About</h3>
              <p className="text-xs text-[#444] leading-relaxed">
                Earn triple points on all travel-related purchases when booking through our exclusive partner portals. Perfect for frequent travelers looking to maximize rewards on their trips. Enjoy the freedom to explore new destinations while accumulating rewards faster, ensuring your travel budget works harder for you.
              </p>
            </div>

            {/* How To Section */}
            <div className="mb-5">
              <h3 className="text-xs font-bold text-[#1E4841] mb-1.5">How To</h3>
              <p className="text-xs text-[#444] leading-relaxed">
                Log into your Coinest account, navigate to the 'Rewards' section, and use the links provided to book your travel. Points automatically triple for all eligible transactions.
              </p>
            </div>

            {/* Terms & Conditions Section */}
            <div className="mb-5">
              <h3 className="text-xs font-bold text-[#1E4841] mb-1.5">Terms & Conditions</h3>
              <ul className="list-disc pl-4 text-xs text-[#444] space-y-1.5 leading-relaxed">
                <li>Must book travel through designated Coinest partner portals.</li>
                <li>Triple points apply only to the first $5,000 of travel expenses.</li>
                <li>Points are awarded after travel is completed.</li>
                <li>Cancellations may result in forfeiture of bonus points.</li>
              </ul>
            </div>

            {/* Partners Section */}
            <div className="mb-6">
              <h3 className="text-xs font-bold text-[#1E4841] mb-1.5">Partners</h3>
              <ul className="list-disc pl-4 text-xs text-[#444] space-y-1">
                <li><span className="text-[#1E4841] underline cursor-pointer hover:opacity-80">Expedia</span></li>
                <li><span className="text-[#1E4841] underline cursor-pointer hover:opacity-80">Booking.com</span></li>
                <li><span className="text-[#1E4841] underline cursor-pointer hover:opacity-80">Airbnb</span></li>
              </ul>
            </div>

            {/* Voucher Code Cards Grid (2 Cards Side-by-Side) */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              
              {/* Voucher Code Card 1 */}
              <div className="bg-[#F9FBF8] rounded-[20px] p-4 border border-[#EAEFE0] flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#1E4841] mb-2">Voucher Code</h4>
                  <div className="bg-[#EBF4EC] text-[#1E4841] font-mono font-bold text-xs p-2.5 rounded-xl border border-[#D4EBD0] text-center tracking-wider">
                    TRAVEL3X
                  </div>
                  <span className="text-[9.5px] text-[#888] font-medium my-2 block">
                    Valid for Hotels, Flights, and Experiences
                  </span>
                </div>

                <button 
                  onClick={() => handleCopy('TRAVEL3X', setCopiedCode1)}
                  className="bg-[#1E4841] text-white font-bold text-xs py-2 px-4 rounded-xl w-full hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs mt-2"
                >
                  {copiedCode1 ? <Check size={13} className="text-[#BBF49C]" /> : <Copy size={13} />}
                  <span>{copiedCode1 ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>

              {/* Voucher Code Card 2 */}
              <div className="bg-[#F9FBF8] rounded-[20px] p-4 border border-[#EAEFE0] flex flex-col justify-between">
                <div>
                  <h4 className="text-xs font-bold text-[#1E4841] mb-2">Voucher Code</h4>
                  <div className="bg-[#EBF4EC] text-[#1E4841] font-mono font-bold text-xs p-2.5 rounded-xl border border-[#D4EBD0] text-center tracking-wider">
                    GOTRAVEL
                  </div>
                  <span className="text-[9.5px] text-[#888] font-medium my-2 block">
                    Valid for Airport Transfer and Car Rental
                  </span>
                </div>

                <button 
                  onClick={() => handleCopy('GOTRAVEL', setCopiedCode2)}
                  className="bg-[#1E4841] text-white font-bold text-xs py-2 px-4 rounded-xl w-full hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs mt-2"
                >
                  {copiedCode2 ? <Check size={13} className="text-[#BBF49C]" /> : <Copy size={13} />}
                  <span>{copiedCode2 ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* RIGHT COLUMN (~30% Width / col-span-4): Share & Related Promos Widgets */}
        <div className="col-span-4 flex flex-col gap-4">
          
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

          {/* Related Promos Widget */}
          <div className="bg-white rounded-[24px] p-4 border border-[#EAEFE0] shadow-2xs flex flex-col gap-3">
            <div className="flex justify-between items-center pb-2 border-b border-[#F0F4E8]">
              <h3 className="text-xs font-bold text-[#1E4841]">Related Promos</h3>
              <button className="bg-transparent border-none text-[#888] hover:text-[#1E4841] cursor-pointer">
                <MoreHorizontal size={14} />
              </button>
            </div>

            {/* Related Promo Card 1 */}
            <div className="group cursor-pointer">
              <div className="w-full h-24 rounded-[14px] bg-[#E2E6DF] mb-2 border border-[#D8DDD5] flex items-center justify-center">
                <Home size={20} className="text-[#1E4841]/70" />
              </div>
              <span className="text-[8.5px] font-bold text-[#888] uppercase tracking-wider block mb-0.5">Accommodation</span>
              <h4 className="text-xs font-bold text-[#1E4841] group-hover:text-[#2C524B] transition-colors">Hotel Upgrade Offers</h4>
            </div>

            {/* Related Promo Card 2 */}
            <div className="group cursor-pointer pt-2 border-t border-[#F0F4E8]">
              <div className="w-full h-24 rounded-[14px] bg-[#E2E6DF] mb-2 border border-[#D8DDD5] flex items-center justify-center">
                <Plane size={20} className="text-[#1E4841]/70" />
              </div>
              <span className="text-[8.5px] font-bold text-[#888] uppercase tracking-wider block mb-0.5">Travel</span>
              <h4 className="text-xs font-bold text-[#1E4841] group-hover:text-[#2C524B] transition-colors">Weekend Getaway Deals</h4>
            </div>

            {/* Related Promo Card 3 */}
            <div className="group cursor-pointer pt-2 border-t border-[#F0F4E8]">
              <div className="w-full h-24 rounded-[14px] bg-[#E2E6DF] mb-2 border border-[#D8DDD5] flex items-center justify-center">
                <Car size={20} className="text-[#1E4841]/70" />
              </div>
              <span className="text-[8.5px] font-bold text-[#888] uppercase tracking-wider block mb-0.5">Investment Philosophy</span>
              <h4 className="text-xs font-bold text-[#1E4841] group-hover:text-[#2C524B] transition-colors">Car Rental Cashback</h4>
            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default PromoDetailsPage;
