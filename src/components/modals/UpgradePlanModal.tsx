import React from 'react';

interface UpgradePlanModalProps {
  onClose: () => void;
}

export const UpgradePlanModal: React.FC<UpgradePlanModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full p-6 lg:p-8 shadow-2xl border border-[#bfc9c3]/50 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center pb-4 border-b border-[#eceef0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#003527] text-[24px]">workspace_premium</span>
            <h2 className="text-xl font-bold text-[#191c1e]">F&amp;B Commercial Investor Plans</h2>
          </div>
          <button onClick={onClose} className="p-1 text-[#707974] hover:text-[#191c1e] rounded-full">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="py-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          {/* Plan 1 */}
          <div className="p-5 bg-[#f7f9fb] rounded-2xl border border-[#bfc9c3]/40 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase text-[#707974]">Basic</span>
              <h3 className="text-lg font-bold text-[#191c1e] mt-1">Free Explorer</h3>
              <p className="text-xl font-black text-[#191c1e] font-data-mono my-2">$0</p>
              <ul className="space-y-2 text-[#404944] mt-4">
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#006c49]">check</span>
                  Browse basic listings
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#006c49]">check</span>
                  Up to 2 property comparisons
                </li>
                <li className="flex items-center gap-1.5 text-[#707974]">
                  <span className="material-symbols-outlined text-[16px]">close</span>
                  No GIS Foot Traffic Heatmap
                </li>
              </ul>
            </div>
            <button className="mt-6 w-full py-2 bg-[#eceef0] text-[#191c1e] font-bold rounded-lg cursor-not-allowed opacity-70">
              Current Tier
            </button>
          </div>

          {/* Plan 2: Pro Investor (Active) */}
          <div className="p-5 bg-[#003527] text-white rounded-2xl border-2 border-[#6cf8bb] shadow-lg flex flex-col justify-between relative">
            <span className="absolute -top-3 right-4 bg-[#6cf8bb] text-[#002117] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              Current Plan
            </span>
            <div>
              <span className="text-[10px] font-bold uppercase text-[#6cf8bb]">Most Popular</span>
              <h3 className="text-lg font-bold text-white mt-1">Pro Investor</h3>
              <p className="text-xl font-black text-white font-data-mono my-2">
                $128 <span className="text-xs font-normal text-white/70">/ month</span>
              </p>
              <ul className="space-y-2 text-white/90 mt-4">
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#6cf8bb]">check</span>
                  Full GIS Footfall Heatmaps
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#6cf8bb]">check</span>
                  URA Comparable Leases Database
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#6cf8bb]">check</span>
                  Unlimited Comparison Matrix
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#6cf8bb]">check</span>
                  Download Valuation PDFs
                </li>
              </ul>
            </div>
            <button className="mt-6 w-full py-2 bg-[#6cf8bb] text-[#002117] font-bold rounded-lg shadow-sm">
              Active Member
            </button>
          </div>

          {/* Plan 3: Enterprise */}
          <div className="p-5 bg-[#f7f9fb] rounded-2xl border border-[#bfc9c3]/40 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold uppercase text-[#707974]">Corporate</span>
              <h3 className="text-lg font-bold text-[#191c1e] mt-1">Enterprise Fund</h3>
              <p className="text-xl font-black text-[#191c1e] font-data-mono my-2">
                $499 <span className="text-xs font-normal text-[#707974]">/ month</span>
              </p>
              <ul className="space-y-2 text-[#404944] mt-4">
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#006c49]">check</span>
                  Everything in Pro Investor
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#006c49]">check</span>
                  Custom API Data Webhooks
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px] text-[#006c49]">check</span>
                  Dedicated Broker Concierge
                </li>
              </ul>
            </div>
            <button
              onClick={onClose}
              className="mt-6 w-full py-2 bg-[#003527] hover:bg-[#064e3b] text-white font-bold rounded-lg cursor-pointer"
            >
              Upgrade to Fund
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
