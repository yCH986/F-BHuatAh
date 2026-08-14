import React from 'react';
import { ViewType } from '../types';

interface SidebarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
  onOpenUpgradeModal: () => void;
  compareCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onNavigate,
  onOpenUpgradeModal,
  compareCount
}) => {
  const navItems: {
    id: ViewType;
    label: string;
    icon: string;
    badge?: number;
  }[] = [
    {
      id: 'commercial-listings',
      label: 'Commercial Listings',
      icon: 'storefront'
    },
    {
      id: 'listing-evaluation',
      label: 'Listing Evaluation',
      icon: 'analytics'
    },
    {
      id: 'compare-listings',
      label: 'Compare Listings',
      icon: 'compare_arrows',
      badge: compareCount > 0 ? compareCount : undefined
    }
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-72 bg-[#f2f4f6] border-r border-[#bfc9c3]/50 z-40 py-8 flex flex-col justify-between select-none">
      {/* Navigation Links */}
      <nav className="px-4 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center justify-between px-4 py-3 rounded-lg transition-all text-left group ${
                isActive
                  ? 'bg-[#064e3b] text-[#ffffff] shadow-sm font-semibold'
                  : 'text-[#404944] hover:bg-[#e6e8ea] hover:text-[#191c1e] font-medium'
              }`}
            >
              <div className="flex items-center gap-3">
                <span
                  className={`material-symbols-outlined text-[20px] transition-colors ${
                    isActive ? 'text-[#6cf8bb]' : 'text-[#707974] group-hover:text-[#003527]'
                  }`}
                >
                  {item.icon}
                </span>
                <span className="text-[14px] leading-5">{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-[11px] font-data-mono font-bold px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-[#6cf8bb] text-[#002113]'
                      : 'bg-[#e0e3e5] text-[#191c1e] group-hover:bg-[#003527] group-hover:text-white'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Account Tier Box at bottom */}
      <div className="px-4 mt-auto">
        <div className="p-4 bg-[#e6e8ea] rounded-xl border border-[#bfc9c3]/50 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-[11px] font-bold text-[#404944] uppercase tracking-wider">
              Account Tier
            </p>
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse"></span>
          </div>
          <p className="text-[18px] font-bold text-[#003527] mt-1 tracking-tight">
            Pro Investor
          </p>
          <p className="text-[11px] text-[#404944] mt-0.5">
            Unlimited URA &amp; Foot Traffic Benchmarks
          </p>
          <button
            onClick={onOpenUpgradeModal}
            className="mt-3 w-full py-2 bg-[#003527] hover:bg-[#064e3b] text-white text-[13px] font-semibold rounded-lg shadow-sm transition-all hover:shadow cursor-pointer active:scale-[0.98]"
          >
            Upgrade Plan
          </button>
        </div>
      </div>
    </aside>
  );
};
