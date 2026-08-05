import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  Plus, 
  Send, 
  CreditCard, 
  Wallet,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Copy,
  CheckCircle2,
  MoreHorizontal,
  Tv,
  ShoppingBag,
  Activity,
  Umbrella,
  GraduationCap
} from 'lucide-react';

const recentPaymentsData = [
  { provider: 'Geico Insurance', id: '128477582', amount: '$450', status: 'Successful', icon: Umbrella, color: '#BBF49C' },
  { provider: 'DISH Network', id: '88002134', amount: '$890', status: 'Successful', icon: Tv, color: '#BBF49C' },
  { provider: 'Coursera', id: '229938095', amount: '$120', status: 'Successful', icon: GraduationCap, color: '#BBF49C' },
];

const categoryConfig = {
  internet: { label: 'Internet & Cable TV', icon: Tv },
  healthcare: { label: 'Healthcare', icon: Activity },
  ecommerce: { label: 'E-commerce', icon: ShoppingBag },
  insurance: { label: 'Insurance', icon: Umbrella }
};

const subItemsMap = {
  internet: [
    'Comcast Xfinity',
    'AT&T Internet and Cable',
    'Spectrum Cable Services',
    'Verizon Fios',
    'Cox Communications',
    'DirecTV',
    'DISH Network',
    'Frontier Communications'
  ],
  healthcare: [
    'Blue Cross Blue Shield',
    'Kaiser Permanente',
    'UnitedHealthcare',
    'Cigna Health'
  ],
  ecommerce: [
    'Amazon Pay',
    'Shopify Payments',
    'eBay Merchant',
    'Walmart Pay'
  ],
  insurance: [
    'Geico Auto & Home',
    'State Farm',
    'Progressive Insurance',
    'Allstate'
  ]
};

const PaymentPage = ({ onNavigateToTransfer }) => {
  const [activeSubHeaderNav, setActiveSubHeaderNav] = useState('payment');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategory, setExpandedCategory] = useState('internet');
  const [selectedCategoryKey, setSelectedCategoryKey] = useState('internet');
  const [selectedSubItem, setSelectedSubItem] = useState('Comcast Xfinity');
  const [selectedCard, setSelectedCard] = useState('mastercard');
  const [virtualAccount, setVirtualAccount] = useState('9876543210');
  const [amount, setAmount] = useState('150.00');
  const [copiedCard, setCopiedCard] = useState(null);
  const [paymentSuccessMsg, setPaymentSuccessMsg] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [showProviderDropdown, setShowProviderDropdown] = useState(false);

  const toggleCategory = (catId) => {
    setExpandedCategory(expandedCategory === catId ? null : catId);
  };

  const handleSelectSubItem = (catKey, subName) => {
    setSelectedCategoryKey(catKey);
    setSelectedSubItem(subName);
    setExpandedCategory(catKey);
  };

  const handleCopy = (cardType, text) => {
    navigator.clipboard.writeText(text);
    setCopiedCard(cardType);
    setTimeout(() => setCopiedCard(null), 2000);
  };

  const handleProceedPayment = () => {
    setPaymentSuccessMsg(true);
    setTimeout(() => setPaymentSuccessMsg(false), 4000);
  };

  const CategoryIcon = categoryConfig[selectedCategoryKey]?.icon || Tv;

  return (
    <main className="flex-1 flex flex-col justify-between h-full min-h-0 select-none overflow-hidden gap-2">
      
      {/* Top Header */}
      <header className="flex justify-between items-center shrink-0 py-0.5">
        <h1 className="text-base font-bold text-[#1E4841]">Payment</h1>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <div className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5">
              <MessageSquare size={12} />
            </div>
            <div className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] cursor-pointer hover:bg-black/5 relative">
              <Bell size={12} />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-[#FF5252] rounded-full"></span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 cursor-pointer pl-1">
            <span className="font-semibold text-[11px] text-[#1E4841]">Andrew Forbist</span>
            <div className="w-6.5 h-6.5 rounded-full bg-[#BBF49C] shrink-0"></div>
          </div>
        </div>
      </header>

      {/* Payment Success Notification Banner */}
      {paymentSuccessMsg && (
        <div className="bg-[#EBF3EB] border border-[#BBF49C] text-[#1E4841] px-3.5 py-2 rounded-[14px] text-xs font-bold flex items-center gap-2 shadow-xs shrink-0 animate-fadeIn">
          <CheckCircle2 size={16} className="text-[#1E4841]" />
          <span>Payment of ${amount} to {selectedSubItem} was processed successfully!</span>
        </div>
      )}

      {/* Main Grid Content (Left Column & Right Column Matching Heights) */}
      <div className="grid grid-cols-12 gap-3.5 items-stretch">
        
        {/* LEFT COLUMN (Service Categories & Accordion List) */}
        <div className="col-span-4 flex flex-col gap-3.5 h-full">
          
          {/* Top Quick Navigation Sub-Header (Transfer, Payment, Virtual Acc, Top Up) */}
          <div className="bg-[#F4F6F0] rounded-[16px] p-1.5 border border-[#EAEFE0] grid grid-cols-4 gap-1 shrink-0">
            {[
              { id: 'transfer', icon: Send, label: 'Transfer', action: () => onNavigateToTransfer && onNavigateToTransfer() },
              { id: 'payment', icon: CreditCard, label: 'Payment' },
              { id: 'virtual', icon: Wallet, label: 'Virtual Acc' },
              { id: 'topup', icon: Plus, label: 'Top Up' }
            ].map(item => {
              const isActive = activeSubHeaderNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveSubHeaderNav(item.id);
                    if (item.action) item.action();
                  }}
                  className={`flex flex-col items-center gap-1 py-1.5 px-1 rounded-[12px] cursor-pointer transition-all ${
                    isActive 
                      ? 'bg-[#EBF3EB] border border-[#BBF49C] text-[#1E4841] shadow-2xs' 
                      : 'text-[#666] hover:text-[#1E4841] hover:bg-black/5'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isActive ? 'bg-[#BBF49C] text-[#1E4841]' : 'bg-white text-[#666]'}`}>
                    <item.icon size={11} />
                  </div>
                  <span className="text-[9px] font-bold truncate max-w-full">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Service Category Search & Accordion Container (Fixed Gap & Height) */}
          <div className="bg-white rounded-[18px] p-3.5 pb-6 border border-[#EAEFE0] flex flex-col gap-3 flex-1 shadow-2xs">
            
            {/* Search Input */}
            <div className="relative shrink-0 flex items-center gap-1.5">
              <div className="relative flex-1">
                <input 
                  type="text" 
                  placeholder="Search providers" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-[#F4F6F0] rounded-full py-1.5 pl-3.5 pr-7 w-full text-[10px] focus:outline-none placeholder:text-[#999] border-none"
                />
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#999]" size={11} />
              </div>
              <button className="w-6.5 h-6.5 rounded-full bg-[#F4F6F0] flex items-center justify-center text-[#666] shrink-0 hover:bg-black/5 cursor-pointer">
                <SlidersHorizontal size={11} />
              </button>
            </div>

            {/* Accordion Categories List (Stacked cleanly from top) */}
            <div className="flex flex-col gap-2">
              
              {/* Category 1: Healthcare */}
              {('healthcare'.includes(searchQuery.toLowerCase()) || subItemsMap.healthcare.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) && (
                <div className="border border-[#F0F4E8] rounded-[14px] overflow-hidden">
                  <div 
                    onClick={() => toggleCategory('healthcare')}
                    className="flex items-center justify-between p-2.5 bg-white hover:bg-[#F9FBF8] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841]">
                        <Activity size={12} />
                      </div>
                      <span className="text-[11px] font-bold text-[#1E4841]">Healthcare</span>
                    </div>
                    {expandedCategory === 'healthcare' ? <ChevronUp size={12} className="text-[#888]" /> : <ChevronDown size={12} className="text-[#888]" />}
                  </div>

                  {expandedCategory === 'healthcare' && (
                    <div className="pl-3 pr-2 pb-2.5 flex flex-col gap-1 border-l-2 border-[#BBF49C] ml-6 my-1">
                      {subItemsMap.healthcare
                        .filter(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((sub, idx) => {
                          const isSelected = selectedSubItem === sub;
                          return (
                            <div
                              key={idx}
                              onClick={() => handleSelectSubItem('healthcare', sub)}
                              className={`py-1.5 px-2.5 text-[10px] rounded-[8px] cursor-pointer transition-colors flex items-center gap-2 ${
                                isSelected 
                                  ? 'bg-[#EBF3EB] text-[#1E4841] font-bold shadow-2xs border-l-3 border-[#1E4841]' 
                                  : 'text-[#555] hover:bg-[#F4F6F0]'
                              }`}
                            >
                              <Activity size={10} className={isSelected ? 'text-[#1E4841]' : 'text-[#888]'} />
                              <span className="truncate">{sub}</span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              )}

              {/* Category 2: E-commerce */}
              {('e-commerce'.includes(searchQuery.toLowerCase()) || subItemsMap.ecommerce.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) && (
                <div className="border border-[#F0F4E8] rounded-[14px] overflow-hidden">
                  <div 
                    onClick={() => toggleCategory('ecommerce')}
                    className="flex items-center justify-between p-2.5 bg-white hover:bg-[#F9FBF8] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841]">
                        <ShoppingBag size={12} />
                      </div>
                      <span className="text-[11px] font-bold text-[#1E4841]">E-commerce</span>
                    </div>
                    {expandedCategory === 'ecommerce' ? <ChevronUp size={12} className="text-[#888]" /> : <ChevronDown size={12} className="text-[#888]" />}
                  </div>

                  {expandedCategory === 'ecommerce' && (
                    <div className="pl-3 pr-2 pb-2.5 flex flex-col gap-1 border-l-2 border-[#BBF49C] ml-6 my-1">
                      {subItemsMap.ecommerce
                        .filter(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((sub, idx) => {
                          const isSelected = selectedSubItem === sub;
                          return (
                            <div
                              key={idx}
                              onClick={() => handleSelectSubItem('ecommerce', sub)}
                              className={`py-1.5 px-2.5 text-[10px] rounded-[8px] cursor-pointer transition-colors flex items-center gap-2 ${
                                isSelected 
                                  ? 'bg-[#EBF3EB] text-[#1E4841] font-bold shadow-2xs border-l-3 border-[#1E4841]' 
                                  : 'text-[#555] hover:bg-[#F4F6F0]'
                              }`}
                            >
                              <ShoppingBag size={10} className={isSelected ? 'text-[#1E4841]' : 'text-[#888]'} />
                              <span className="truncate">{sub}</span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              )}

              {/* Category 3: Internet & Cable TV (Expanded Target UI) */}
              {('internet & cable tv'.includes(searchQuery.toLowerCase()) || subItemsMap.internet.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) && (
                <div className="border border-[#EAEFE0] rounded-[14px] overflow-hidden bg-white shadow-2xs">
                  <div 
                    onClick={() => toggleCategory('internet')}
                    className="flex items-center justify-between p-2.5 bg-white hover:bg-[#F9FBF8] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841]">
                        <Tv size={12} />
                      </div>
                      <span className="text-[11px] font-bold text-[#1E4841]">Internet & Cable TV</span>
                    </div>
                    {expandedCategory === 'internet' ? <ChevronUp size={12} className="text-[#888]" /> : <ChevronDown size={12} className="text-[#888]" />}
                  </div>

                  {expandedCategory === 'internet' && (
                    <div className="pl-3 pr-2 pb-2.5 flex flex-col gap-1 border-l-2 border-[#BBF49C] ml-6 my-1">
                      {subItemsMap.internet
                        .filter(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((sub, idx) => {
                          const isSelected = selectedSubItem === sub;
                          return (
                            <div
                              key={idx}
                              onClick={() => handleSelectSubItem('internet', sub)}
                              className={`py-1.5 px-2.5 text-[10px] rounded-[8px] cursor-pointer transition-colors flex items-center gap-2 ${
                                isSelected 
                                  ? 'bg-[#EBF3EB] text-[#1E4841] font-bold shadow-2xs border-l-3 border-[#1E4841]' 
                                  : 'text-[#555] hover:bg-[#F4F6F0]'
                              }`}
                            >
                              <Tv size={10} className={isSelected ? 'text-[#1E4841]' : 'text-[#888]'} />
                              <span className="truncate">{sub}</span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              )}

              {/* Category 4: Insurance */}
              {('insurance'.includes(searchQuery.toLowerCase()) || subItemsMap.insurance.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))) && (
                <div className="border border-[#F0F4E8] rounded-[14px] overflow-hidden">
                  <div 
                    onClick={() => toggleCategory('insurance')}
                    className="flex items-center justify-between p-2.5 bg-white hover:bg-[#F9FBF8] cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-6.5 h-6.5 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841]">
                        <Umbrella size={12} />
                      </div>
                      <span className="text-[11px] font-bold text-[#1E4841]">Insurance</span>
                    </div>
                    {expandedCategory === 'insurance' ? <ChevronUp size={12} className="text-[#888]" /> : <ChevronDown size={12} className="text-[#888]" />}
                  </div>

                  {expandedCategory === 'insurance' && (
                    <div className="pl-3 pr-2 pb-2.5 flex flex-col gap-1 border-l-2 border-[#BBF49C] ml-6 my-1">
                      {subItemsMap.insurance
                        .filter(sub => sub.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map((sub, idx) => {
                          const isSelected = selectedSubItem === sub;
                          return (
                            <div
                              key={idx}
                              onClick={() => handleSelectSubItem('insurance', sub)}
                              className={`py-1.5 px-2.5 text-[10px] rounded-[8px] cursor-pointer transition-colors flex items-center gap-2 ${
                                isSelected 
                                  ? 'bg-[#EBF3EB] text-[#1E4841] font-bold shadow-2xs border-l-3 border-[#1E4841]' 
                                  : 'text-[#555] hover:bg-[#F4F6F0]'
                              }`}
                            >
                              <Umbrella size={10} className={isSelected ? 'text-[#1E4841]' : 'text-[#888]'} />
                              <span className="truncate">{sub}</span>
                            </div>
                          );
                        })}
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>

        </div>

        {/* RIGHT COLUMN (Recent Payments & Make a Payment Form) */}
        <div className="col-span-8 flex flex-col gap-3.5 h-full">
          
          {/* Recent Payments Section */}
          <div className="bg-white rounded-[18px] p-3.5 border border-[#EAEFE0] shadow-2xs shrink-0">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-bold text-[#1E4841] text-[11.5px]">Recent Payments</h3>
              <button className="text-[9.5px] font-bold text-[#666] hover:text-[#1E4841] cursor-pointer">Show More</button>
            </div>

            {/* 3 Horizontal Payment Cards Side-by-Side */}
            <div className="grid grid-cols-3 gap-2.5">
              {recentPaymentsData.map((item, idx) => (
                <div key={idx} className="bg-[#F8FAF6] rounded-[12px] p-2.5 border border-[#EAEFE0] flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-6.5 h-6.5 rounded-full bg-[#BBF49C] flex items-center justify-center text-[#1E4841] shrink-0">
                      <item.icon size={11} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9.5px] font-bold text-[#1E4841] truncate leading-tight">{item.provider}</p>
                      <p className="text-[7.5px] text-[#888] leading-tight">{item.id}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 pl-1">
                    <p className="text-[9.5px] font-bold text-[#1E4841] leading-tight">{item.amount}</p>
                    <span className="text-[7.5px] font-bold leading-tight block text-[#1E4841]">
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Make a Payment Form Card */}
          <div className="bg-white rounded-[18px] p-4.5 pb-6 border border-[#EAEFE0] shadow-2xs flex flex-col justify-between flex-1">
            
            <div className="flex flex-col flex-1 justify-between">
              
              {/* Card Header */}
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <h3 className="font-bold text-[#1E4841] text-xs">Make a Payment</h3>
                  <MoreHorizontal size={13} className="text-[#999] cursor-pointer" />
                </div>

                {/* Light Green Inner Form Box */}
                <div className="bg-[#EFF4E8] rounded-[16px] p-3.5 flex flex-col gap-3 border border-[#E5EBDD]">
                  
                  {/* Payment Account Cards */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Payment Account</label>
                    <div className="grid grid-cols-2 gap-2.5">
                      
                      {/* Dark Green Mastercard Card */}
                      <div 
                        onClick={() => setSelectedCard('mastercard')}
                        className={`p-2.5 rounded-[14px] cursor-pointer transition-all border ${
                          selectedCard === 'mastercard' 
                            ? 'bg-[#1E4841] text-white border-[#1E4841] shadow-2xs' 
                            : 'bg-white text-[#1E4841] border-[#EAEFE0] hover:border-[#BBF49C]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-md bg-white/10 flex items-center justify-center shrink-0">
                            <div className="grid grid-cols-2 gap-[2px]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#BBF49C]"></span>
                              <span className="w-1.5 h-1.5 rounded-full bg-white/80"></span>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[8px] opacity-75 truncate">Freedom Unlimited Mastercard</p>
                            <p className="text-[12px] font-bold leading-none mt-0.5">$539,000</p>
                            <p className="text-[7.5px] opacity-60 mt-0.5 flex items-center gap-0.5 truncate">
                              5582 5574 8376 5487 
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleCopy('mastercard', '5582 5574 8376 5487'); }} 
                                className="hover:opacity-100 opacity-70 ml-1 cursor-pointer"
                              >
                                {copiedCard === 'mastercard' ? <span className="text-[#BBF49C] text-[8px] font-bold">Copied!</span> : <Copy size={7.5} />}
                              </button>
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Light Visa Card */}
                      <div 
                        onClick={() => setSelectedCard('visa')}
                        className={`p-2.5 rounded-[14px] cursor-pointer transition-all border ${
                          selectedCard === 'visa' 
                            ? 'bg-[#1E4841] text-white border-[#1E4841] shadow-2xs' 
                            : 'bg-white text-[#1E4841] border-[#EAEFE0] hover:border-[#BBF49C]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-md bg-[#F4F6F0] flex items-center justify-center font-extrabold text-[8.5px] text-[#1E4841] shrink-0">
                            VISA
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[8px] text-[#888] truncate">Platinum Plus Visa</p>
                            <p className="text-[12px] font-bold leading-none mt-0.5 text-[#1E4841]">$415,000</p>
                            <p className="text-[7.5px] text-[#888] mt-0.5 flex items-center gap-0.5 truncate">
                              4532 8723 0045 9967 
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleCopy('visa', '4532 8723 0045 9967'); }} 
                                className="hover:opacity-100 opacity-70 ml-1 cursor-pointer"
                              >
                                {copiedCard === 'visa' ? <span className="text-[#1E4841] text-[8px] font-bold">Copied!</span> : <Copy size={7.5} />}
                              </button>
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Service Provider Inline Interactive Dropdowns */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1E4841] mb-1">Service Provider</label>
                    <div className="grid grid-cols-2 gap-2.5 relative">
                      
                      {/* Primary Category Selector */}
                      <div className="relative">
                        <div 
                          onClick={() => { setShowCategoryDropdown(!showCategoryDropdown); setShowProviderDropdown(false); }}
                          className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0] flex items-center justify-between cursor-pointer hover:border-[#BBF49C] transition-colors"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <div className="w-4 h-4 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
                              <CategoryIcon size={9} />
                            </div>
                            <span className="font-semibold text-[#1E4841] truncate">{categoryConfig[selectedCategoryKey]?.label}</span>
                          </div>
                          <ChevronDown size={12} className="text-[#999] shrink-0 ml-1" />
                        </div>

                        {/* Category Dropdown Menu */}
                        {showCategoryDropdown && (
                          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#EAEFE0] rounded-[12px] shadow-lg z-50 overflow-hidden py-1">
                            {Object.entries(categoryConfig).map(([key, config]) => {
                              const IconComp = config.icon;
                              return (
                                <div
                                  key={key}
                                  onClick={() => {
                                    setSelectedCategoryKey(key);
                                    setSelectedSubItem(subItemsMap[key][0]);
                                    setExpandedCategory(key);
                                    setShowCategoryDropdown(false);
                                  }}
                                  className="px-3 py-1.5 text-[10.5px] hover:bg-[#EBF3EB] cursor-pointer flex items-center gap-2 font-medium text-[#1E4841]"
                                >
                                  <IconComp size={10} />
                                  <span>{config.label}</span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Provider Sub-Category Selector */}
                      <div className="relative">
                        <div 
                          onClick={() => { setShowProviderDropdown(!showProviderDropdown); setShowCategoryDropdown(false); }}
                          className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0] flex items-center justify-between cursor-pointer hover:border-[#BBF49C] transition-colors"
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <div className="w-4 h-4 rounded-full bg-[#EBF4EC] flex items-center justify-center text-[#1E4841] shrink-0">
                              <CategoryIcon size={9} />
                            </div>
                            <span className="font-semibold text-[#1E4841] truncate">{selectedSubItem}</span>
                          </div>
                          <ChevronDown size={12} className="text-[#999] shrink-0 ml-1" />
                        </div>

                        {/* Provider Dropdown Menu */}
                        {showProviderDropdown && (
                          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-[#EAEFE0] rounded-[12px] shadow-lg z-50 max-h-48 overflow-y-auto py-1 scrollbar-none">
                            {subItemsMap[selectedCategoryKey]?.map((prov, idx) => (
                              <div
                                key={idx}
                                onClick={() => {
                                  setSelectedSubItem(prov);
                                  setShowProviderDropdown(false);
                                }}
                                className={`px-3 py-1.5 text-[10.5px] hover:bg-[#EBF3EB] cursor-pointer flex items-center gap-2 font-medium ${
                                  selectedSubItem === prov ? 'bg-[#EBF3EB] text-[#1E4841] font-bold' : 'text-[#555]'
                                }`}
                              >
                                <CategoryIcon size={10} />
                                <span>{prov}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  </div>

                  {/* Virtual Account Field */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1E4841] mb-0.5">Virtual Account</label>
                    <div className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0]">
                      <input 
                        type="text" 
                        value={virtualAccount}
                        onChange={(e) => setVirtualAccount(e.target.value)}
                        className="w-full text-[#1E4841] font-semibold focus:outline-none bg-transparent"
                      />
                    </div>
                  </div>

                  {/* Amount Field */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1E4841] mb-0.5">Amount</label>
                    <div className="bg-white rounded-[12px] py-2 px-3 text-[10.5px] border border-[#EAEFE0]">
                      <input 
                        type="text" 
                        value={`$${amount}`}
                        onChange={(e) => setAmount(e.target.value.replace('$', ''))}
                        className="w-full text-[#1E4841] font-bold focus:outline-none bg-transparent"
                      />
                    </div>
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end items-center gap-2.5 pt-3.5 mt-2 border-t border-[#F0F4E8]">
                <button 
                  onClick={() => {
                    setAmount('150.00');
                    setVirtualAccount('9876543210');
                  }}
                  className="px-4 py-2 text-[11px] font-semibold text-[#555] hover:text-[#1E4841] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleProceedPayment}
                  className="px-5 py-2.5 bg-[#1E4841] text-white font-bold text-[11px] rounded-[12px] hover:bg-[#15342F] transition-colors shadow-2xs cursor-pointer"
                >
                  Proceed to Payment
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
};

export default PaymentPage;
