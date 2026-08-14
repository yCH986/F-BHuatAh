import React, { useState } from 'react';
import { CommercialListing } from '../types';

interface ListingEvaluationViewProps {
  currentListing: CommercialListing;
  allListings?: CommercialListing[];
  onSelectListing?: (listing: CommercialListing) => void;
  onToggleCompare: (id: string) => void;
  isCompared: boolean;
  onOpenReportModal: () => void;
  onNavigateToCompare: () => void;
}

export const ListingEvaluationView: React.FC<ListingEvaluationViewProps> = ({
  currentListing,
  onToggleCompare,
  isCompared,
  onOpenReportModal,
  onNavigateToCompare
}) => {
  const [trafficDayType, setTrafficDayType] = useState<'weekday' | 'weekend' | 'holiday'>('weekday');
  const [interactiveHeatmapActive, setInteractiveHeatmapActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Adjust traffic chart slightly based on day type
  const getTrafficData = () => {
    if (trafficDayType === 'weekend') {
      return [
        { label: '8AM', percentage: 10 },
        { label: '12PM', percentage: 70 },
        { label: '4PM', percentage: 80, highlight: true },
        { label: '7PM', percentage: 95, highlight: true },
        { label: '10PM', percentage: 85 },
        { label: '2AM', percentage: 40 }
      ];
    }
    if (trafficDayType === 'holiday') {
      return [
        { label: '8AM', percentage: 15 },
        { label: '12PM', percentage: 75 },
        { label: '4PM', percentage: 85, highlight: true },
        { label: '7PM', percentage: 90, highlight: true },
        { label: '10PM', percentage: 70 },
        { label: '2AM', percentage: 25 }
      ];
    }
    return currentListing.footTraffic.hourlyDistribution;
  };

  return (
    <div className="flex flex-col w-full px-6 lg:px-10 py-8 gap-8 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-10 bg-[#003527] text-white px-5 py-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-[#6cf8bb]/40 animate-in fade-in slide-in-from-top-2 duration-200">
          <span className="material-symbols-outlined text-[#6cf8bb] text-[20px]">check_circle</span>
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Header / Summary Section */}
      <div className="flex flex-col md:flex-row gap-6 items-start justify-between">
        <div className="flex-1">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[12px] font-bold text-[#404944] uppercase tracking-wider">
              Property Evaluation
            </span>
          </div>

          <h1 className="text-[32px] lg:text-[36px] font-bold text-[#191c1e] tracking-tight leading-tight">
            {currentListing.title}, {currentListing.unit}
          </h1>

          <p className="text-[15px] text-[#404944] mt-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-[#003527]">
              location_on
            </span>
            <span>{currentListing.district}</span>
          </p>

          {/* Badges */}
          <div className="flex flex-wrap gap-3 mt-4">
            <div className="bg-[#064e3b]/10 px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-[#064e3b]/20">
              <span className="material-symbols-outlined text-[16px] text-[#003527]">
                verified
              </span>
              <span className="text-[13px] font-bold text-[#003527]">
                Score: {currentListing.overallScore}/100 (Prime)
              </span>
            </div>

            <div className="bg-[#e6e8ea] px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-[#bfc9c3]/50">
              <span className="material-symbols-outlined text-[16px] text-[#404944]">
                restaurant
              </span>
              <span className="text-[13px] font-semibold text-[#191c1e]">
                {currentListing.amenities.find((a) => a.includes('F&B')) || 'F&B Approved'}
              </span>
            </div>

            <div className="bg-[#e6e8ea] px-3.5 py-1.5 rounded-full flex items-center gap-2 border border-[#bfc9c3]/50">
              <span className="material-symbols-outlined text-[16px] text-[#404944]">
                square_foot
              </span>
              <span className="text-[13px] font-semibold text-[#191c1e]">
                {currentListing.sizeSqft.toLocaleString()} sqft
              </span>
            </div>
          </div>
        </div>

        {/* Est Lease Value Widget */}
        <div className="bg-white p-5 rounded-xl border border-[#bfc9c3]/50 shadow-sm w-full md:w-80">
          <p className="text-[11px] font-bold text-[#404944] uppercase tracking-wider mb-1">
            Est. Lease Value
          </p>
          <div className="flex items-end gap-2">
            <span className="text-[28px] font-bold text-[#003527] font-data-mono leading-none">
              ${currentListing.leaseAnalysis.estLeaseValuePsf.toFixed(2)}
            </span>
            <span className="text-xs text-[#404944] mb-0.5">psf / mo</span>
          </div>
          <p className="text-xs text-[#404944] mt-2 border-t border-[#eceef0] pt-2">
            Total: <span className="font-bold text-[#191c1e]">${currentListing.leaseAnalysis.estMonthlyTotal.toLocaleString()}/mo</span>
          </p>
          <div className="mt-3 w-full bg-[#eceef0] h-2 rounded-full overflow-hidden">
            <div
              className="bg-[#003527] h-full rounded-full transition-all duration-700"
              style={{ width: `${currentListing.leaseAnalysis.districtPercentileValue}%` }}
            />
          </div>
          <p className="text-[11px] text-[#404944] mt-1 text-right font-medium">
            {currentListing.leaseAnalysis.districtPercentileText}
          </p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Core Data (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          {/* Factor 2: Foot Traffic & Heatmap */}
          <section className="bg-white rounded-2xl border border-[#bfc9c3]/50 p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
              <h2 className="text-[20px] font-bold text-[#191c1e] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#003527]">directions_walk</span>
                Foot Traffic Analysis
              </h2>
              <div className="flex items-center gap-2">
                <select
                  value={trafficDayType}
                  onChange={(e) => setTrafficDayType(e.target.value as any)}
                  className="bg-[#eceef0] text-[#191c1e] font-semibold text-xs px-3 py-1.5 rounded-lg border border-[#bfc9c3]/40 focus:ring-2 focus:ring-[#003527] outline-none cursor-pointer"
                >
                  <option value="weekday">Average Weekday</option>
                  <option value="weekend">Average Weekend</option>
                  <option value="holiday">Public Holiday</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {/* Peak Volume Card */}
              <div className="bg-[#f7f9fb] p-4 rounded-xl border border-[#bfc9c3]/40 flex flex-col justify-between">
                <p className="text-[11px] font-bold text-[#404944] uppercase">
                  Peak Volume ({currentListing.footTraffic.peakTime})
                </p>
                <div className="mt-2">
                  <span className="text-[32px] font-bold text-[#191c1e] font-data-mono">
                    {currentListing.footTraffic.peakVolumePaxHr.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#404944] ml-2">pax/hr</span>
                </div>
                <div className="flex items-center gap-1 mt-2 text-[#006c49] text-xs font-semibold">
                  <span className="material-symbols-outlined text-[16px]">trending_up</span>
                  <span>+{currentListing.footTraffic.vsDistrictAvgPct}% vs District Avg</span>
                </div>
              </div>

              {/* Traffic Distribution Hourly Bar Chart */}
              <div className="bg-[#f7f9fb] p-4 rounded-xl border border-[#bfc9c3]/40">
                <p className="text-[11px] font-bold text-[#404944] uppercase mb-4">
                  Traffic Distribution
                </p>
                <div className="flex items-end h-24 gap-2.5 w-full pt-2">
                  {getTrafficData().map((bar, idx) => (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group">
                      <div
                        style={{ height: `${bar.percentage}%` }}
                        className={`w-full rounded-t-md transition-all duration-300 relative ${
                          bar.highlight
                            ? 'bg-[#003527]'
                            : 'bg-[#e0e3e5] group-hover:bg-[#003527]/70'
                        }`}
                      >
                        {/* Hover Tooltip */}
                        <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-[#191c1e] text-white text-[10px] py-0.5 px-1.5 rounded pointer-events-none transition-opacity font-data-mono z-10 whitespace-nowrap">
                          {bar.percentage}% density
                        </div>
                      </div>
                      <span className="font-data-mono text-[#404944] text-[10px] mt-1">
                        {bar.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Interactive Heatmap Canvas Container */}
            <div className="relative w-full h-[320px] rounded-xl overflow-hidden border border-[#bfc9c3]/50 bg-[#e6e8ea] shadow-inner flex flex-col">
              {/* Simulated Map Visuals with heat pulses */}
              <div className="absolute inset-0 bg-[#e8eae6] bg-[radial-gradient(#bfc9c3_1px,transparent_1px)] [background-size:16px_16px]">
                {/* Street lines */}
                <svg className="w-full h-full opacity-60 pointer-events-none">
                  <path d="M -50 160 L 900 160" stroke="#ffffff" strokeWidth="24" />
                  <path d="M 350 -50 L 350 400" stroke="#ffffff" strokeWidth="28" />
                  <path d="M 120 0 L 120 400" stroke="#ffffff" strokeWidth="16" />
                  <path d="M 600 0 L 600 400" stroke="#ffffff" strokeWidth="18" />
                  
                  {/* Heatmap overlay glow */}
                  <circle cx="350" cy="160" r="110" fill="#10b981" opacity="0.35" className="animate-pulse" />
                  <circle cx="350" cy="160" r="65" fill="#eab308" opacity="0.45" />
                  <circle cx="350" cy="160" r="30" fill="#ef4444" opacity="0.55" />

                  {/* Secondary pedestrian trails */}
                  <circle cx="200" cy="160" r="50" fill="#10b981" opacity="0.25" />
                  <circle cx="500" cy="160" r="60" fill="#10b981" opacity="0.3" />
                </svg>

                {/* Subject Property Location Pin */}
                <div className="absolute left-[350px] top-[160px] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
                  <div className="relative">
                    <span className="w-4 h-4 bg-[#003527] rounded-full ring-4 ring-white shadow-lg block animate-ping absolute inset-0"></span>
                    <span className="w-4 h-4 bg-[#003527] rounded-full ring-4 ring-white shadow-lg block relative"></span>
                  </div>
                  <div className="mt-1.5 bg-[#003527] text-white px-2 py-0.5 rounded text-[11px] font-bold shadow-md whitespace-nowrap">
                    📍 {currentListing.title} (Subject)
                  </div>
                </div>

                {/* Nearby MRT and Points */}
                <div className="absolute left-[200px] top-[110px] -translate-x-1/2 -translate-y-1/2 z-10">
                  <span className="bg-white/90 border border-[#bfc9c3] px-2 py-0.5 rounded text-[10px] font-bold text-[#191c1e] shadow-sm flex items-center gap-1">
                    🚇 MRT Link (250m)
                  </span>
                </div>
                <div className="absolute left-[520px] top-[190px] -translate-x-1/2 -translate-y-1/2 z-10">
                  <span className="bg-white/90 border border-[#bfc9c3] px-2 py-0.5 rounded text-[10px] font-bold text-[#191c1e] shadow-sm flex items-center gap-1">
                    🏢 Corporate Hub
                  </span>
                </div>
              </div>

              {/* Heatmap overlay UI toggle and details */}
              <div className="absolute top-3 right-3 z-30 flex items-center gap-2">
                <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#bfc9c3]/50 text-xs font-semibold text-[#191c1e] shadow-sm flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] animate-ping"></span>
                  <span>Live Footfall Index: 92/100</span>
                </div>
              </div>

              <div className="absolute bottom-3 left-3 z-30">
                <div className="bg-white/95 backdrop-blur-md px-3 py-2 rounded-lg border border-[#bfc9c3]/50 text-xs shadow-sm max-w-sm">
                  <span className="font-bold text-[#003527] block text-[11px] uppercase tracking-wider">
                    Foot Traffic Heatmap Active
                  </span>
                  <span className="text-[11px] text-[#404944]">
                    Concentrated pedestrian flow from Telok Ayer MRT through Amoy Street dining corridor.
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Factor 1: Local Demographics & Factor 3: Competition Landscape */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Factor 1: Demographics */}
            <section className="bg-white rounded-2xl border border-[#bfc9c3]/50 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-[20px] font-bold text-[#191c1e] mb-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#003527]">groups</span>
                  Local Demographics
                </h2>
                <p className="text-xs text-[#404944] mb-5">Within 1km radius catchments</p>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#191c1e] mb-1">
                      <span>PMEBs (Professionals)</span>
                      <span className="font-data-mono">{currentListing.demographics.pmebsPct}%</span>
                    </div>
                    <div className="w-full bg-[#eceef0] h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#003527] h-full rounded-full"
                        style={{ width: `${currentListing.demographics.pmebsPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#191c1e] mb-1">
                      <span>Residents</span>
                      <span className="font-data-mono">{currentListing.demographics.residentsPct}%</span>
                    </div>
                    <div className="w-full bg-[#eceef0] h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#374559] h-full rounded-full"
                        style={{ width: `${currentListing.demographics.residentsPct}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-[#191c1e] mb-1">
                      <span>Tourists</span>
                      <span className="font-data-mono">{currentListing.demographics.touristsPct}%</span>
                    </div>
                    <div className="w-full bg-[#eceef0] h-2.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#006c49] h-full rounded-full"
                        style={{ width: `${currentListing.demographics.touristsPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#eceef0]">
                <p className="text-[11px] font-bold text-[#404944] uppercase mb-1">
                  Key Insight
                </p>
                <p className="text-xs text-[#191c1e] leading-relaxed">
                  {currentListing.demographics.keyInsight}
                </p>
              </div>
            </section>

            {/* Factor 3: Competition Landscape */}
            <section className="bg-white rounded-2xl border border-[#bfc9c3]/50 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <h2 className="text-[20px] font-bold text-[#191c1e] mb-1 flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#003527]">storefront</span>
                  Competitive Landscape
                </h2>
                <p className="text-xs text-[#404944] mb-4">
                  F&amp;B Outlets within {currentListing.competition.radius}
                </p>

                {/* Donut Chart */}
                <div className="relative w-44 h-44 mx-auto mb-4">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#e0e3e5"
                      strokeWidth="18"
                    />
                    {/* Segment 1: Bars/Pubs */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#003527"
                      strokeWidth="18"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 * (1 - currentListing.competition.barsPubsPct / 100)}
                    />
                    {/* Segment 2: Cafes */}
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="#006c49"
                      strokeWidth="18"
                      strokeDasharray="251.2"
                      strokeDashoffset={251.2 * (1 - currentListing.competition.cafesPct / 100)}
                      style={{
                        transform: `rotate(${currentListing.competition.barsPubsPct * 3.6}deg)`,
                        transformOrigin: '50% 50%'
                      }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[26px] font-bold text-[#191c1e] font-data-mono leading-none">
                      {currentListing.competition.totalNearbyOutlets}
                    </span>
                    <span className="text-[10px] font-bold uppercase text-[#404944] tracking-wider mt-0.5">
                      Total F&amp;B
                    </span>
                  </div>
                </div>

                {/* Donut Legend */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#003527]" />
                    <span className="text-[#191c1e]">
                      Bars/Pubs ({currentListing.competition.barsPubsPct}%)
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#006c49]" />
                    <span className="text-[#191c1e]">
                      Cafes ({currentListing.competition.cafesPct}%)
                    </span>
                  </div>
                  <div className="flex items-center gap-2 col-span-2">
                    <div className="w-3 h-3 rounded-full bg-[#e0e3e5] border border-[#707974]" />
                    <span className="text-[#191c1e]">
                      Fine Dining ({currentListing.competition.fineDiningPct}%)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#eceef0] text-[11px] text-[#404944]">
                {currentListing.competition.saturationSummary}
              </div>
            </section>
          </div>

          {/* Factor 6: Comparable Leases (Past 6 Months) Table */}
          <section className="bg-white rounded-2xl border border-[#bfc9c3]/50 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-[#eceef0] bg-[#f7f9fb] flex justify-between items-center">
              <h2 className="text-[18px] font-bold text-[#191c1e] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#003527]">request_quote</span>
                Comparable Leases (Past 6 Months)
              </h2>
              <span className="text-xs text-[#006c49] font-semibold bg-[#6cf8bb]/30 px-2.5 py-1 rounded">
                URA Commercial Verified
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#f2f4f6] border-b border-[#bfc9c3]/40">
                    <th className="p-3.5 font-bold text-[#404944] uppercase tracking-wider">
                      Property
                    </th>
                    <th className="p-3.5 font-bold text-[#404944] uppercase tracking-wider">
                      Size (sqft)
                    </th>
                    <th className="p-3.5 font-bold text-[#404944] uppercase tracking-wider">
                      Lease Rate (psf)
                    </th>
                    <th className="p-3.5 font-bold text-[#404944] uppercase tracking-wider">
                      Term
                    </th>
                    <th className="p-3.5 font-bold text-[#404944] uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eceef0]">
                  {currentListing.leaseAnalysis.comparableLeases.map((row, idx) => (
                    <tr
                      key={idx}
                      className={`transition-colors ${
                        row.isSubject
                          ? 'bg-[#003527]/5 font-semibold text-[#003527]'
                          : 'hover:bg-[#f7f9fb] text-[#191c1e]'
                      }`}
                    >
                      <td className="p-3.5 font-medium flex items-center gap-1.5">
                        {row.property}
                        {row.isSubject && (
                          <span className="material-symbols-outlined text-[16px] text-[#003527]">
                            stars
                          </span>
                        )}
                      </td>
                      <td className="p-3.5 font-data-mono">{row.sizeSqft.toLocaleString()}</td>
                      <td className="p-3.5 font-data-mono font-bold">
                        ${row.ratePsf.toFixed(2)} {row.isSubject ? '(Est)' : ''}
                      </td>
                      <td className="p-3.5">{row.term}</td>
                      <td className="p-3.5">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
                            row.status === 'Active'
                              ? 'bg-[#003527] text-white'
                              : 'bg-[#ffdad6] text-[#ba1a1a]'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Right Column: Contextual Data (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Factor 4: Access & Transport */}
          <section className="bg-white rounded-2xl border border-[#bfc9c3]/50 p-6 shadow-sm">
            <h3 className="text-[18px] font-bold text-[#191c1e] mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#003527]">commute</span>
              Access &amp; Transport
            </h3>
            <ul className="space-y-4">
              {currentListing.transit.map((t, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-0.5 w-8 h-8 rounded-full bg-[#374559] text-white flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]">
                      {t.type === 'mrt' ? 'train' : t.type === 'bus' ? 'directions_bus' : 'local_parking'}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#191c1e]">{t.name}</p>
                    <p className="text-[11px] text-[#404944]">{t.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Factor 5: Points of Interest */}
          <section className="bg-white rounded-2xl border border-[#bfc9c3]/50 p-6 shadow-sm">
            <h3 className="text-[18px] font-bold text-[#191c1e] mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#003527]">location_city</span>
              Points of Interest
            </h3>
            <div className="flex flex-col gap-2">
              {currentListing.pointsOfInterest.map((poi, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center p-2.5 bg-[#f7f9fb] rounded-lg border border-[#bfc9c3]/40 text-xs"
                >
                  <span className="font-semibold text-[#191c1e]">{poi.name}</span>
                  <span className="font-data-mono text-[#404944] font-bold">{poi.distance}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Factor 7: Future Developments */}
          <section className="bg-white rounded-2xl border border-[#bfc9c3]/50 p-6 shadow-sm">
            <h3 className="text-[18px] font-bold text-[#191c1e] mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[#003527]">construction</span>
              Future Developments
            </h3>
            <div className="relative pl-5 border-l-2 border-[#bfc9c3] space-y-4">
              {currentListing.futureDevelopments.map((dev, idx) => (
                <div key={idx} className="relative">
                  <div
                    className={`absolute -left-[27px] top-1 w-3.5 h-3.5 rounded-full border-2 border-white ${
                      idx === 0 ? 'bg-[#003527]' : 'bg-[#707974]'
                    }`}
                  />
                  <p className="text-[11px] font-bold text-[#003527] mb-0.5">{dev.timeline}</p>
                  <p className="text-xs font-bold text-[#191c1e]">{dev.title}</p>
                  <p className="text-[11px] text-[#404944] mt-0.5 leading-normal">
                    {dev.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 mt-auto pt-2">
            <button
              onClick={onOpenReportModal}
              className="w-full bg-[#003527] hover:bg-[#064e3b] text-white text-xs font-bold py-3.5 rounded-lg shadow-sm transition-all flex justify-center items-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">description</span>
              <span>Generate Full Report</span>
            </button>

            <button
              onClick={() => {
                onToggleCompare(currentListing.id);
                showToast(
                  isCompared
                    ? `Removed ${currentListing.title} from comparison matrix`
                    : `Added ${currentListing.title} to comparison matrix`
                );
              }}
              className={`w-full text-xs font-bold py-3.5 rounded-lg transition-colors flex justify-center items-center gap-2 cursor-pointer border ${
                isCompared
                  ? 'bg-[#e6e8ea] text-[#ba1a1a] border-[#ba1a1a]/40 hover:bg-[#ffdad6]'
                  : 'bg-white border-[#003527] text-[#003527] hover:bg-[#003527]/5'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isCompared ? 'remove_circle_outline' : 'compare_arrows'}
              </span>
              <span>{isCompared ? 'Remove from Compare' : 'Add to Compare'}</span>
            </button>

            {isCompared && (
              <button
                onClick={onNavigateToCompare}
                className="w-full bg-[#6cf8bb]/30 hover:bg-[#6cf8bb]/50 text-[#002117] text-xs font-bold py-2.5 rounded-lg border border-[#6cf8bb] transition-all flex items-center justify-center gap-1.5"
              >
                <span>View Comparison Table</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
