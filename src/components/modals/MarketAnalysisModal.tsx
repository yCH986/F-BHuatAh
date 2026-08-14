import React, { useState } from 'react';

interface MarketAnalysisModalProps {
  onClose: () => void;
}

export const MarketAnalysisModal: React.FC<MarketAnalysisModalProps> = ({ onClose }) => {
  const [selectedSubmarket, setSelectedSubmarket] = useState('Core Central Region');

  const submarkets = [
    {
      name: 'Core Central Region (CCR)',
      avgPsf: '$16.40 PSF',
      vacancyRate: '4.8%',
      trend: '+4.2% YoY',
      sentiment: 'Bullish - High Demand',
      description: 'Chinatown, Tanjong Pagar, and Telok Ayer shophouses remain the prime driver for premium dining & bars.'
    },
    {
      name: 'Rest of Central Region (RCR)',
      avgPsf: '$10.80 PSF',
      vacancyRate: '6.2%',
      trend: '+1.8% YoY',
      sentiment: 'Steady Growth',
      description: 'East Coast & Bugis enclaves benefit from strong weekend cafe crawling and tourist density.'
    },
    {
      name: 'Outside Central Region (OCR)',
      avgPsf: '$7.50 PSF',
      vacancyRate: '3.9%',
      trend: '+2.1% YoY',
      sentiment: 'Resilient Defensive',
      description: 'Suburban regional malls (Jurong, Tampines) deliver high transactional volume with lower margin volatility.'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] shadow-2xl border border-[#bfc9c3]/50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-4 px-6 bg-[#f7f9fb] border-b border-[#eceef0] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#003527] text-[24px]">trending_up</span>
            <h2 className="text-lg font-bold text-[#191c1e]">Singapore F&amp;B Retail Market Intelligence</h2>
          </div>
          <button onClick={onClose} className="p-1 text-[#707974] hover:text-[#191c1e] rounded-full">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          {/* Key Singapore Macro Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="p-3.5 bg-[#f2f4f6] rounded-xl border border-[#bfc9c3]/40">
              <span className="text-[10px] text-[#707974] uppercase font-bold block">F&amp;B Sector Index</span>
              <span className="text-xl font-bold text-[#003527] font-data-mono mt-1 block">114.2 pts</span>
              <span className="text-[10px] text-[#006c49] font-semibold">+3.8% YoY</span>
            </div>
            <div className="p-3.5 bg-[#f2f4f6] rounded-xl border border-[#bfc9c3]/40">
              <span className="text-[10px] text-[#707974] uppercase font-bold block">Avg Shophouse Rent</span>
              <span className="text-xl font-bold text-[#191c1e] font-data-mono mt-1 block">$14.20 PSF</span>
              <span className="text-[10px] text-[#006c49] font-semibold">Stable</span>
            </div>
            <div className="p-3.5 bg-[#f2f4f6] rounded-xl border border-[#bfc9c3]/40">
              <span className="text-[10px] text-[#707974] uppercase font-bold block">Avg Mall Rent</span>
              <span className="text-xl font-bold text-[#191c1e] font-data-mono mt-1 block">$18.50 PSF</span>
              <span className="text-[10px] text-[#006c49] font-semibold">+5.1% YoY</span>
            </div>
            <div className="p-3.5 bg-[#f2f4f6] rounded-xl border border-[#bfc9c3]/40">
              <span className="text-[10px] text-[#707974] uppercase font-bold block">Tourist Spending Index</span>
              <span className="text-xl font-bold text-[#003527] font-data-mono mt-1 block">96.4%</span>
              <span className="text-[10px] text-[#006c49] font-semibold">Near 2019 Peak</span>
            </div>
          </div>

          {/* Submarket Breakdown */}
          <div>
            <h4 className="text-xs font-bold text-[#191c1e] uppercase tracking-wider mb-3">
              Submarket Benchmarks &amp; Vacancy Rates
            </h4>
            <div className="space-y-3">
              {submarkets.map((sm, idx) => (
                <div key={idx} className="p-4 bg-[#f7f9fb] rounded-xl border border-[#bfc9c3]/40">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h5 className="text-sm font-bold text-[#191c1e]">{sm.name}</h5>
                      <span className="text-[11px] text-[#006c49] font-semibold">{sm.sentiment}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-data-mono font-bold text-sm text-[#003527] block">{sm.avgPsf}</span>
                      <span className="text-[10px] text-[#404944]">Vacancy: {sm.vacancyRate}</span>
                    </div>
                  </div>
                  <p className="text-[#404944] leading-relaxed">{sm.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#f7f9fb] border-t border-[#eceef0] flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-[#003527] text-white font-bold rounded-lg text-xs">
            Close Analysis
          </button>
        </div>
      </div>
    </div>
  );
};
