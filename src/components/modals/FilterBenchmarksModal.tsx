import React, { useState } from 'react';

interface FilterBenchmarksModalProps {
  onClose: () => void;
  onApply: (weights: { footTraffic: number; costPsf: number; provisions: number; demographics: number }) => void;
}

export const FilterBenchmarksModal: React.FC<FilterBenchmarksModalProps> = ({ onClose, onApply }) => {
  const [footTraffic, setFootTraffic] = useState(40);
  const [costPsf, setCostPsf] = useState(30);
  const [provisions, setProvisions] = useState(20);
  const [demographics, setDemographics] = useState(10);

  const total = footTraffic + costPsf + provisions + demographics;

  const handleSave = () => {
    onApply({ footTraffic, costPsf, provisions, demographics });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#bfc9c3]/50 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex justify-between items-center pb-4 border-b border-[#eceef0]">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#003527] text-[22px]">tune</span>
            <h3 className="text-lg font-bold text-[#191c1e]">Attractiveness Benchmark Weights</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#707974] hover:text-[#191c1e] rounded-full"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="py-5 space-y-5 text-xs">
          <p className="text-[#404944] leading-relaxed">
            Customize the AI scoring algorithm weightings. Grades and Attractiveness Indices will recalculate based on your business model priorities.
          </p>

          <div>
            <div className="flex justify-between font-bold text-[#191c1e] mb-1">
              <span>Foot Traffic &amp; Peak Pedestrian Volume</span>
              <span className="font-data-mono">{footTraffic}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={footTraffic}
              onChange={(e) => setFootTraffic(Number(e.target.value))}
              className="w-full accent-[#003527] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between font-bold text-[#191c1e] mb-1">
              <span>Cost Efficiency &amp; Base PSF Rent</span>
              <span className="font-data-mono">{costPsf}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={costPsf}
              onChange={(e) => setCostPsf(Number(e.target.value))}
              className="w-full accent-[#003527] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between font-bold text-[#191c1e] mb-1">
              <span>F&amp;B Provisions (Grease Trap, Exhaust, Power)</span>
              <span className="font-data-mono">{provisions}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={provisions}
              onChange={(e) => setProvisions(Number(e.target.value))}
              className="w-full accent-[#003527] cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between font-bold text-[#191c1e] mb-1">
              <span>Demographic Purchasing Power &amp; PMEBs</span>
              <span className="font-data-mono">{demographics}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={demographics}
              onChange={(e) => setDemographics(Number(e.target.value))}
              className="w-full accent-[#003527] cursor-pointer"
            />
          </div>

          <div className="p-3 bg-[#f2f4f6] rounded-xl flex justify-between items-center font-bold">
            <span className="text-[#404944]">Total Weight Allocation:</span>
            <span className={`font-data-mono ${total === 100 ? 'text-[#006c49]' : 'text-[#ba1a1a]'}`}>
              {total}% {total !== 100 && '(Normalizes automatically)'}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-[#eceef0] flex justify-end gap-3">
          <button
            onClick={() => {
              setFootTraffic(40);
              setCostPsf(30);
              setProvisions(20);
              setDemographics(10);
            }}
            className="px-4 py-2 rounded-lg bg-[#eceef0] text-[#191c1e] text-xs font-bold hover:bg-[#e6e8ea]"
          >
            Reset Default
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-lg bg-[#003527] hover:bg-[#064e3b] text-white text-xs font-bold shadow-md cursor-pointer"
          >
            Recalculate Grades
          </button>
        </div>
      </div>
    </div>
  );
};
