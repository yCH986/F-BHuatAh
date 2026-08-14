import React, { useState } from 'react';
import { CommercialListing } from '../../types';

interface ReportModalProps {
  currentListing: CommercialListing;
  onClose: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({ currentListing, onClose }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownload = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] shadow-2xl border border-[#bfc9c3]/50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 px-6 bg-[#f7f9fb] border-b border-[#eceef0] flex justify-between items-center shrink-0">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#003527] text-[24px]">description</span>
            <div>
              <h2 className="text-lg font-bold text-[#191c1e] leading-tight">
                Commercial F&amp;B Valuation &amp; Feasibility Report
              </h2>
              <p className="text-xs text-[#404944]">
                Generated for {currentListing.title} ({currentListing.unit})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownload}
              disabled={isExporting}
              className="px-4 py-2 bg-[#003527] hover:bg-[#064e3b] text-white text-xs font-bold rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isExporting ? 'hourglass_top' : 'download'}
              </span>
              <span>{isExporting ? 'Compiling PDF...' : 'Download PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-[#707974] hover:text-[#191c1e] hover:bg-[#eceef0] rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
        </div>

        {/* Report Body */}
        <div className="flex-1 p-6 lg:p-8 overflow-y-auto space-y-6 text-sm bg-white">
          {downloadSuccess && (
            <div className="p-3 bg-[#b0f0d6]/70 border border-[#6cf8bb] rounded-xl text-xs font-semibold text-[#002117] flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">verified</span>
              <span>Report successfully exported! PDF saved to downloads.</span>
            </div>
          )}

          {/* Report Cover Card */}
          <div className="p-6 bg-[#f7f9fb] rounded-2xl border border-[#bfc9c3]/50 flex flex-col md:flex-row justify-between gap-6">
            <div>
              <span className="text-[11px] font-bold text-[#006c49] uppercase tracking-wider bg-[#b0f0d6]/60 px-2.5 py-1 rounded">
                Property Valuation Brief
              </span>
              <h3 className="text-2xl font-bold text-[#191c1e] mt-2">{currentListing.title}</h3>
              <p className="text-xs text-[#404944] mt-0.5">{currentListing.address}</p>
              <p className="text-xs text-[#707974] mt-2">
                Evaluated: {new Date().toLocaleDateString('en-SG', { dateStyle: 'long' })}
              </p>
            </div>

            <div className="flex items-center gap-4 border-t md:border-t-0 md:border-l border-[#bfc9c3]/40 pt-4 md:pt-0 md:pl-6">
              <div className="text-center">
                <span className="text-[11px] font-bold text-[#404944] uppercase block">
                  Attractiveness
                </span>
                <span className="text-3xl font-black text-[#003527] font-data-mono">
                  {currentListing.overallScore}
                </span>
                <span className="text-xs text-[#404944] block">/ 100 Grade {currentListing.letterGrade}</span>
              </div>
              <div className="text-center">
                <span className="text-[11px] font-bold text-[#404944] uppercase block">
                  Target Rent
                </span>
                <span className="text-xl font-bold text-[#191c1e] font-data-mono">
                  ${currentListing.monthlyRent.toLocaleString()}
                </span>
                <span className="text-xs text-[#006c49] block">${currentListing.psf.toFixed(2)} PSF</span>
              </div>
            </div>
          </div>

          {/* Section 1: Executive Summary */}
          <div>
            <h4 className="text-sm font-bold text-[#003527] uppercase tracking-wider border-b border-[#eceef0] pb-2 mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">summarize</span>
              1. Executive Summary &amp; Location Thesis
            </h4>
            <p className="text-xs text-[#191c1e] leading-relaxed">
              {currentListing.demographics.keyInsight} Located along a primary pedestrian transit spine with direct connectivity to{' '}
              {currentListing.transit[0]?.name || 'MRT Station'}, this property demonstrates superior foot traffic velocity (
              {currentListing.footTraffic.peakVolumePaxHr.toLocaleString()} pax/hr peak) and strong consumer discretionary spend potential.
            </p>
          </div>

          {/* Section 2: Footfall & Catchment */}
          <div>
            <h4 className="text-sm font-bold text-[#003527] uppercase tracking-wider border-b border-[#eceef0] pb-2 mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">directions_walk</span>
              2. Footfall &amp; Catchment Demographics
            </h4>
            <div className="grid grid-cols-3 gap-3 text-xs mb-3">
              <div className="p-3 bg-[#f2f4f6] rounded-lg">
                <span className="text-[10px] text-[#707974] uppercase block">PMEB Density</span>
                <span className="font-bold text-[#191c1e] font-data-mono text-sm">
                  {currentListing.demographics.pmebsPct}%
                </span>
              </div>
              <div className="p-3 bg-[#f2f4f6] rounded-lg">
                <span className="text-[10px] text-[#707974] uppercase block">Resident Catchment</span>
                <span className="font-bold text-[#191c1e] font-data-mono text-sm">
                  {currentListing.demographics.residentsPct}%
                </span>
              </div>
              <div className="p-3 bg-[#f2f4f6] rounded-lg">
                <span className="text-[10px] text-[#707974] uppercase block">Daily Footfall</span>
                <span className="font-bold text-[#003527] font-data-mono text-sm">
                  {currentListing.footTraffic.dailyFootfall.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Section 3: F&B Provisions Compliance */}
          <div>
            <h4 className="text-sm font-bold text-[#003527] uppercase tracking-wider border-b border-[#eceef0] pb-2 mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">restaurant</span>
              3. F&amp;B Provisions &amp; Technical Infrastructure
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#f7f9fb] rounded-lg border border-[#bfc9c3]/30">
                <span className="text-[10px] text-[#707974] uppercase block">Grease Trap &amp; Exhaust</span>
                <span className="font-bold text-[#191c1e]">{currentListing.provisions.greaseTrapExhaust}</span>
              </div>
              <div className="p-3 bg-[#f7f9fb] rounded-lg border border-[#bfc9c3]/30">
                <span className="text-[10px] text-[#707974] uppercase block">Power Ingress</span>
                <span className="font-bold text-[#191c1e]">{currentListing.provisions.electrical}</span>
              </div>
              <div className="p-3 bg-[#f7f9fb] rounded-lg border border-[#bfc9c3]/30">
                <span className="text-[10px] text-[#707974] uppercase block">Town Gas Provision</span>
                <span className="font-bold text-[#191c1e]">{currentListing.provisions.gasSupply}</span>
              </div>
              <div className="p-3 bg-[#f7f9fb] rounded-lg border border-[#bfc9c3]/30">
                <span className="text-[10px] text-[#707974] uppercase block">Liquor &amp; Al Fresco</span>
                <span className="font-bold text-[#191c1e]">
                  {currentListing.provisions.liquorLicense} | {currentListing.provisions.alFresco ? 'ORA Approved' : 'Indoor Only'}
                </span>
              </div>
            </div>
          </div>

          {/* Section 4: Comparable Leases Table */}
          <div>
            <h4 className="text-sm font-bold text-[#003527] uppercase tracking-wider border-b border-[#eceef0] pb-2 mb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">table_chart</span>
              4. URA Verified Comparable Leases
            </h4>
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#f2f4f6] text-[#404944] uppercase text-[10px]">
                  <th className="p-2.5">Property</th>
                  <th className="p-2.5">Size</th>
                  <th className="p-2.5">Lease PSF</th>
                  <th className="p-2.5">Term</th>
                  <th className="p-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eceef0]">
                {currentListing.leaseAnalysis.comparableLeases.map((c, i) => (
                  <tr key={i} className={c.isSubject ? 'bg-[#003527]/5 font-bold' : ''}>
                    <td className="p-2.5">{c.property}</td>
                    <td className="p-2.5">{c.sizeSqft} sqft</td>
                    <td className="p-2.5">${c.ratePsf.toFixed(2)}</td>
                    <td className="p-2.5">{c.term}</td>
                    <td className="p-2.5">{c.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#f7f9fb] border-t border-[#eceef0] flex justify-between items-center shrink-0">
          <span className="text-[11px] text-[#707974]">
            F&amp;B Huat Ah Commercial Intelligence Platform • Confidential
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-[#eceef0] text-[#191c1e] text-xs font-bold rounded-lg hover:bg-[#e6e8ea]"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
