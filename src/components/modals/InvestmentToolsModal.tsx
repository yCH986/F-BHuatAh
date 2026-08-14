import React, { useState } from 'react';

interface InvestmentToolsModalProps {
  onClose: () => void;
}

export const InvestmentToolsModal: React.FC<InvestmentToolsModalProps> = ({ onClose }) => {
  const [seatingCapacity, setSeatingCapacity] = useState(45);
  const [avgSpendPax, setAvgSpendPax] = useState(38);
  const [tableTurnsPerDay, setTableTurnsPerDay] = useState(2.5);
  const [monthlyRent, setMonthlyRent] = useState(14000);
  const [operatingDays, setOperatingDays] = useState(26);

  // Calculations
  const dailyCovers = seatingCapacity * tableTurnsPerDay;
  const dailyRevenue = dailyCovers * avgSpendPax;
  const monthlyRevenue = dailyRevenue * operatingDays;
  const rentToRevenueRatio = monthlyRevenue > 0 ? (monthlyRent / monthlyRevenue) * 100 : 0;
  const estimatedGrossProfit = monthlyRevenue * 0.65; // ~65% gross margin typical for SG F&B

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] shadow-2xl border border-[#bfc9c3]/50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-4 px-6 bg-[#f7f9fb] border-b border-[#eceef0] flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#003527] text-[24px]">calculate</span>
            <h2 className="text-lg font-bold text-[#191c1e]">F&amp;B Revenue &amp; Rent Feasibility Calculator</h2>
          </div>
          <button onClick={onClose} className="p-1 text-[#707974] hover:text-[#191c1e] rounded-full">
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-xs">
          <p className="text-[#404944] leading-relaxed">
            Estimate target cover velocity and rent-to-revenue feasibility ratio before committing to a lease agreement. In Singapore F&amp;B, optimal rent-to-revenue is typically <strong>10% to 15%</strong>.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                Seating Capacity (Pax)
              </label>
              <input
                type="number"
                value={seatingCapacity}
                onChange={(e) => setSeatingCapacity(Number(e.target.value))}
                className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 font-data-mono text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                Average Check / Spend per Pax ($)
              </label>
              <input
                type="number"
                value={avgSpendPax}
                onChange={(e) => setAvgSpendPax(Number(e.target.value))}
                className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 font-data-mono text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                Table Turns Per Day
              </label>
              <input
                type="number"
                step="0.1"
                value={tableTurnsPerDay}
                onChange={(e) => setTableTurnsPerDay(Number(e.target.value))}
                className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 font-data-mono text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                Monthly Asking Rent ($)
              </label>
              <input
                type="number"
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(Number(e.target.value))}
                className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 font-data-mono text-sm font-bold"
              />
            </div>
          </div>

          {/* Results Display */}
          <div className="p-5 bg-[#f2f4f6] rounded-2xl border border-[#bfc9c3]/50 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#003527]">
              Projected Monthly Financials
            </h4>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-white rounded-xl shadow-xs">
                <span className="text-[10px] text-[#707974] uppercase block">Monthly Revenue</span>
                <span className="text-base font-bold text-[#191c1e] font-data-mono">
                  ${Math.round(monthlyRevenue).toLocaleString()}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-xs">
                <span className="text-[10px] text-[#707974] uppercase block">Est. Gross Profit (65%)</span>
                <span className="text-base font-bold text-[#003527] font-data-mono">
                  ${Math.round(estimatedGrossProfit).toLocaleString()}
                </span>
              </div>
              <div className="p-3 bg-white rounded-xl shadow-xs">
                <span className="text-[10px] text-[#707974] uppercase block">Rent-to-Revenue Ratio</span>
                <span
                  className={`text-base font-bold font-data-mono ${
                    rentToRevenueRatio <= 15 ? 'text-[#006c49]' : 'text-[#ba1a1a]'
                  }`}
                >
                  {rentToRevenueRatio.toFixed(1)}%
                </span>
              </div>
            </div>

            <div className="text-[11px] text-[#404944] pt-2 border-t border-[#bfc9c3]/30">
              {rentToRevenueRatio <= 12 ? (
                <span className="text-[#006c49] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span>
                  Excellent Feasibility: Rent burden is well below 12%, ensuring healthy net margins.
                </span>
              ) : rentToRevenueRatio <= 16 ? (
                <span className="text-[#003527] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">info</span>
                  Standard Feasibility: Rent ratio is within healthy industry benchmark (12-16%).
                </span>
              ) : (
                <span className="text-[#ba1a1a] font-bold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">warning</span>
                  Elevated Rent Burden: Rent exceeds 16% of projected turnover. Requires higher ticket size or table turns.
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="p-4 bg-[#f7f9fb] border-t border-[#eceef0] flex justify-end">
          <button onClick={onClose} className="px-5 py-2 bg-[#003527] text-white font-bold rounded-lg text-xs">
            Close Calculator
          </button>
        </div>
      </div>
    </div>
  );
};
