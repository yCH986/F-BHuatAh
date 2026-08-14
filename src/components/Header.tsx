import React, { useState } from 'react';
import { ViewType } from '../types';

interface HeaderProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onOpenUpgradeModal: () => void;
  onOpenReportModal: () => void;
  onOpenInvestmentTools: () => void;
  compareCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  onOpenUpgradeModal,
  onOpenReportModal,
  onOpenInvestmentTools,
  compareCount
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [unreadCount, setUnreadCount] = useState(3);

  const notifications = [
    {
      id: 1,
      title: 'New Commercial Listing in Telok Ayer',
      desc: 'Ground floor F&B space (1,400 sqft) at $19.50 PSF just listed.',
      time: '12m ago',
      icon: 'storefront',
      unread: true
    },
    {
      id: 2,
      title: 'URA Master Plan Update: Amoy Street',
      desc: 'Phase 2 weekend pedestrianization announced for Q1 2026.',
      time: '1h ago',
      icon: 'campaign',
      unread: true
    },
    {
      id: 3,
      title: 'Comparable Lease Benchmark Closed',
      desc: '112 Amoy Street closed at $22.00 PSF (3+3 yrs).',
      time: '3h ago',
      icon: 'check_circle',
      unread: true
    }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-[#f7f9fb]/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 flex items-center justify-between px-6 lg:px-10 border-b border-[#bfc9c3]/30">
      {/* Brand / Logo */}
      <div 
        onClick={() => onNavigate('commercial-listings')}
        className="flex items-center gap-3 cursor-pointer select-none group"
      >
        <img
          alt="F&B Huat Ah Logo"
          className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4JztACTRNM2UL1JckOfZOmjM8Igv4a7z1IXR3BwFNq9Iu3ufs5OqN7JO58pH6RGR74D8u9UbkerpWckwnni81mCMkeUjRn86D-QlizDDf4PjSFSeTeM7mu63qCp3VpDvkW1FQzZIRfVbCRxu7rfZobyL4OVG6yyYfy6bbS3Owu-GOc58apmR4MaeukVP098ICZxrdfaB8c-FTyVN70CrkuDtqhPS57oem6pUryBU9qzNiNnr160bl"
        />
        <div className="flex flex-col">
          <span className="font-semibold text-[20px] text-[#003527] tracking-tight leading-tight flex items-center gap-1.5">
            F&amp;B Huat Ah
            <span className="text-[10px] uppercase font-bold tracking-widest bg-[#6cf8bb]/40 text-[#006c49] px-1.5 py-0.5 rounded">
              SG Core
            </span>
          </span>
        </div>
      </div>

      {/* Navigation & Controls */}
      <div className="flex items-center gap-4 md:gap-6">
        <nav className="hidden md:flex items-center gap-7 mr-2">
          <button 
            onClick={onOpenInvestmentTools}
            className="text-[14px] font-semibold text-[#404944] hover:text-[#003527] transition-colors flex items-center gap-1"
          >
            <span>Investment Tools</span>
          </button>
          <button 
            onClick={onOpenReportModal}
            className="text-[14px] font-semibold text-[#404944] hover:text-[#003527] transition-colors flex items-center gap-1"
          >
            <span>Reports</span>
            <span className="bg-[#003527] text-white text-[10px] font-data-mono px-1.5 py-0.2 rounded-full">
              PDF
            </span>
          </button>
        </nav>

        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileMenu(false);
              if (unreadCount > 0) setUnreadCount(0);
            }}
            className="p-2 rounded-full hover:bg-[#e6e8ea] text-[#404944] transition-colors relative"
            title="Notifications"
          >
            <span className="material-symbols-outlined text-[22px]">notifications</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#ba1a1a] rounded-full ring-2 ring-white"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-[#bfc9c3]/50 py-3 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between px-4 pb-2 border-b border-[#e6e8ea]">
                <span className="font-semibold text-sm text-[#191c1e]">Commercial Market Alerts</span>
                <span className="text-xs text-[#006c49] font-medium cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-[#eceef0]">
                {notifications.map((item) => (
                  <div key={item.id} className="p-3 hover:bg-[#f7f9fb] transition-colors cursor-pointer flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#b0f0d6]/50 text-[#003527] flex items-center justify-center shrink-0 mt-0.5">
                      <span className="material-symbols-outlined text-[16px]">{item.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#191c1e] line-clamp-1">{item.title}</p>
                      <p className="text-[11px] text-[#404944] line-clamp-2 mt-0.5">{item.desc}</p>
                      <span className="text-[10px] text-[#707974] mt-1 inline-block">{item.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 pt-2 border-t border-[#e6e8ea] text-center">
                <button 
                  onClick={() => {
                    setShowNotifications(false);
                    onNavigate('commercial-listings');
                  }}
                  className="text-xs font-semibold text-[#003527] hover:underline"
                >
                  Explore All 24+ Active F&amp;B Listings
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-2 focus:outline-none group"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border border-[#bfc9c3] group-hover:border-[#003527] transition-all"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiL810fNC6IcUief_6FtA3HF3hae2HSpMjJ4_WKvZVwMqlgmMmHKMiwqQNcq_RQ9YeFeaPoYdfQ_GT8dLoHbseTHU8MmbhLrrhYwSEfSibjAaT0hyh4uLobKPgR-a2JsCtmx-IfR0El_dR40G9VT_IgEkdjv16Xo5KvX2w1ntYkwQ0gbEnZEtEWvG8FRsoOhenefi1HGY7IsxesRdC_epRJYe8nQ1KiPOQdiCURDoX03DLxcXk7YIA"
            />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#bfc9c3]/50 py-3 z-50">
              <div className="px-4 pb-3 border-b border-[#e6e8ea]">
                <p className="text-sm font-bold text-[#191c1e]">Sheryl Tan</p>
                <p className="text-xs text-[#404944]">Commercial Investor (F&amp;B)</p>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-[#b0f0d6]/60 text-[#002117] text-[11px] font-semibold">
                  <span className="material-symbols-outlined text-[14px]">workspace_premium</span>
                  Pro Investor Plan
                </div>
              </div>
              <div className="py-2 text-xs text-[#404944]">
                <button 
                  onClick={() => {
                    setShowProfileMenu(false);
                    onNavigate('compare-listings');
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#f7f9fb] flex justify-between items-center"
                >
                  <span>Compared Properties</span>
                  <span className="bg-[#003527] text-white rounded-full px-2 py-0.5 text-[10px] font-mono">
                    {compareCount}
                  </span>
                </button>
                <button 
                  onClick={() => {
                    setShowProfileMenu(false);
                    onOpenReportModal();
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#f7f9fb]"
                >
                  Saved Valuation Reports
                </button>
                <button 
                  onClick={() => {
                    setShowProfileMenu(false);
                    onOpenUpgradeModal();
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-[#f7f9fb] text-[#006c49] font-semibold"
                >
                  Manage Subscription &amp; API
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
