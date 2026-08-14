import React, { useState } from 'react';
import { CommercialListing } from '../types';

interface CompareListingsViewProps {
  comparedListings: CommercialListing[];
  allListings: CommercialListing[];
  onRemoveFromCompare: (id: string) => void;
  onAddListingToCompare: (listing: CommercialListing) => void;
  onSelectForEvaluation: (listing: CommercialListing) => void;
  onOpenReportModal: () => void;
  onOpenContactAgentModal: (listing?: CommercialListing) => void;
}

export const CompareListingsView: React.FC<CompareListingsViewProps> = ({
  comparedListings,
  allListings,
  onRemoveFromCompare,
  onAddListingToCompare,
  onSelectForEvaluation,
  onOpenReportModal,
  onOpenContactAgentModal
}) => {
  const [selectedListingToAdd, setSelectedListingToAdd] = useState<string>('');

  // Unshortlisted listings to add
  const availableToAdd = allListings.filter(
    (l) => !comparedListings.some((c) => c.id === l.id)
  );

  return (
    <div className="flex flex-col w-full px-6 lg:px-10 py-8 gap-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 pb-6 border-b border-[#eceef0]">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="text-[12px] font-bold text-[#404944] uppercase tracking-wider">
              Matrix Analysis
            </span>
            <span className="bg-[#6cf8bb]/40 text-[#006c49] text-[10px] font-bold px-2 py-0.5 rounded">
              {comparedListings.length} Properties Shortlisted
            </span>
          </div>
          <h1 className="text-[32px] lg:text-[36px] font-bold text-[#191c1e] tracking-tight leading-tight">
            Listing Comparison
          </h1>
          <p className="text-[14px] text-[#404944] max-w-3xl leading-normal">
            Side-by-side analysis of key commercial metrics, demographics, and footfall.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenReportModal}
            className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#f7f9fb] border border-[#bfc9c3]/50 text-[#191c1e] text-[13px] font-semibold rounded-lg shadow-sm transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px] text-[#003527]">save</span>
            <span>Save Report</span>
          </button>

          <button
            onClick={() => onOpenContactAgentModal()}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#003527] hover:bg-[#064e3b] text-white text-[13px] font-semibold rounded-lg shadow-md transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">support_agent</span>
            <span>Contact Agents</span>
          </button>
        </div>
      </div>

      {comparedListings.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-[#bfc9c3]/40 text-center flex flex-col items-center">
          <span className="material-symbols-outlined text-[48px] text-[#707974] mb-3">
            compare_arrows
          </span>
          <h3 className="text-xl font-bold text-[#191c1e] mb-1">No Properties in Comparison</h3>
          <p className="text-sm text-[#404944] max-w-md mb-6">
            Select properties from Commercial Listings or Listing Evaluation to compare their lease terms, footfall, and provisions side-by-side.
          </p>
          <div className="flex gap-3">
            {allListings.slice(0, 3).map((l) => (
              <button
                key={l.id}
                onClick={() => onAddListingToCompare(l)}
                className="px-4 py-2 bg-[#003527] text-white text-xs font-bold rounded-lg shadow-sm hover:bg-[#064e3b]"
              >
                + Add {l.title}
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Comparison Table Container */
        <div className="bg-white rounded-2xl border border-[#bfc9c3]/50 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              {/* Sticky Table Header */}
              <thead>
                <tr className="bg-[#f7f9fb] border-b border-[#bfc9c3]/50">
                  <th className="p-5 w-60 min-w-56 align-bottom bg-[#f7f9fb]">
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#404944]">
                        Property Matrix
                      </span>
                      <span className="text-sm font-bold text-[#191c1e]">
                        Evaluating {comparedListings.length} Spaces
                      </span>
                    </div>

                    {availableToAdd.length > 0 && (
                      <div className="mt-4">
                        <select
                          value={selectedListingToAdd}
                          onChange={(e) => {
                            const found = allListings.find((l) => l.id === e.target.value);
                            if (found) {
                              onAddListingToCompare(found);
                              setSelectedListingToAdd('');
                            }
                          }}
                          className="w-full text-xs p-2 rounded-lg bg-white border border-[#bfc9c3]/60 text-[#191c1e] font-medium outline-none cursor-pointer"
                        >
                          <option value="">+ Add Property...</option>
                          {availableToAdd.map((l) => (
                            <option key={l.id} value={l.id}>
                              {l.title} ({l.district.slice(0, 15)}...)
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </th>

                  {comparedListings.map((item) => (
                    <th key={item.id} className="p-5 w-72 min-w-64 align-top border-l border-[#eceef0]">
                      <div className="flex flex-col gap-2 relative">
                        {/* Remove button */}
                        <button
                          onClick={() => onRemoveFromCompare(item.id)}
                          className="absolute -top-2 -right-2 p-1 text-[#707974] hover:text-[#ba1a1a] hover:bg-[#eceef0] rounded-full transition-colors"
                          title="Remove from comparison"
                        >
                          <span className="material-symbols-outlined text-[18px]">close</span>
                        </button>

                        {/* Top Match Badge */}
                        {item.isTopMatch && (
                          <span className="self-start bg-[#6cf8bb]/40 text-[#006c49] font-bold text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                            Top Match
                          </span>
                        )}

                        {/* Image Thumbnail */}
                        <div className="h-32 rounded-xl overflow-hidden bg-[#e0e3e5] relative mt-1">
                          <img
                            src={item.imageUrl}
                            alt={item.imageAlt}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-2 left-2 bg-black/70 backdrop-blur-xs text-white text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                            {item.type}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-[#191c1e] leading-snug line-clamp-1">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#404944] line-clamp-1">{item.address}</p>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-[#eceef0] text-xs">
                {/* 1. FINANCIAL DETAILS SECTION */}
                <tr className="bg-[#f2f4f6]">
                  <td
                    colSpan={comparedListings.length + 1}
                    className="p-3.5 font-bold uppercase tracking-wider text-[#003527] text-[11px] bg-[#f2f4f6]"
                  >
                    1. Financial &amp; Lease Terms
                  </td>
                </tr>

                {/* Monthly Rent */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Monthly Rent</td>
                  {comparedListings.map((item) => {
                    const minRent = Math.min(...comparedListings.map((c) => c.monthlyRent));
                    const isBest = item.monthlyRent === minRent;
                    return (
                      <td key={item.id} className="p-4 border-l border-[#eceef0] font-data-mono">
                        <span className="text-sm font-bold text-[#191c1e]">
                          ${item.monthlyRent.toLocaleString()} / mo
                        </span>
                        {isBest && comparedListings.length > 1 && (
                          <span className="ml-2 bg-[#6cf8bb]/40 text-[#006c49] text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                            Best Value
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Price PSF */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Price PSF</td>
                  {comparedListings.map((item) => {
                    const minPsf = Math.min(...comparedListings.map((c) => c.psf));
                    const isLowest = item.psf === minPsf;
                    return (
                      <td key={item.id} className="p-4 border-l border-[#eceef0] font-data-mono">
                        <span className="text-sm font-bold text-[#003527]">
                          ${item.psf.toFixed(2)} PSF
                        </span>
                        {isLowest && comparedListings.length > 1 && (
                          <span className="ml-2 bg-[#b0f0d6]/70 text-[#002117] text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                            Lowest
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Floor Area */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Floor Area</td>
                  {comparedListings.map((item) => {
                    const maxSize = Math.max(...comparedListings.map((c) => c.sizeSqft));
                    const isLargest = item.sizeSqft === maxSize;
                    return (
                      <td key={item.id} className="p-4 border-l border-[#eceef0] font-data-mono">
                        <span className="text-sm font-bold text-[#191c1e]">
                          {item.sizeSqft.toLocaleString()} sqft
                        </span>
                        {isLargest && comparedListings.length > 1 && (
                          <span className="ml-2 bg-[#e6e8ea] text-[#191c1e] text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                            Largest
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>

                {/* Min Lease Term */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Min. Lease Term</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0] text-[#191c1e]">
                      {item.minLeaseTerm}
                    </td>
                  ))}
                </tr>

                {/* 2. FOOT TRAFFIC & DEMOGRAPHICS */}
                <tr className="bg-[#f2f4f6]">
                  <td
                    colSpan={comparedListings.length + 1}
                    className="p-3.5 font-bold uppercase tracking-wider text-[#003527] text-[11px] bg-[#f2f4f6]"
                  >
                    2. Foot Traffic &amp; Demographics
                  </td>
                </tr>

                {/* Daily Footfall */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Est. Daily Footfall</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0]">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold font-data-mono text-[#191c1e]">
                          {item.footTraffic.dailyFootfall.toLocaleString()}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 ${
                            item.footTraffic.footfallTrend === 'up'
                              ? 'bg-[#b0f0d6] text-[#003527]'
                              : item.footTraffic.footfallTrend === 'down'
                              ? 'bg-[#ffdad6] text-[#ba1a1a]'
                              : 'bg-[#e6e8ea] text-[#404944]'
                          }`}
                        >
                          {item.footTraffic.footfallYoY}
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Primary Persona */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Primary Persona</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0]">
                      <div className="flex flex-wrap gap-1">
                        {item.demographics.primaryPersona.map((p, idx) => (
                          <span
                            key={idx}
                            className="bg-[#f2f4f6] text-[#191c1e] px-2 py-0.5 rounded text-[11px] font-medium border border-[#bfc9c3]/30"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                </tr>

                {/* 3. F&B PROVISIONS */}
                <tr className="bg-[#f2f4f6]">
                  <td
                    colSpan={comparedListings.length + 1}
                    className="p-3.5 font-bold uppercase tracking-wider text-[#003527] text-[11px] bg-[#f2f4f6]"
                  >
                    3. F&amp;B Provisions &amp; Licensing
                  </td>
                </tr>

                {/* Exhaust & Grease Trap */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Exhaust &amp; Grease Trap</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0]">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`material-symbols-outlined text-[16px] ${
                            item.provisions.greaseTrapStatus === 'fully-fitted'
                              ? 'text-[#006c49]'
                              : item.provisions.greaseTrapStatus === 'none'
                              ? 'text-[#ba1a1a]'
                              : 'text-[#eab308]'
                          }`}
                        >
                          {item.provisions.greaseTrapStatus === 'fully-fitted'
                            ? 'check_circle'
                            : item.provisions.greaseTrapStatus === 'none'
                            ? 'cancel'
                            : 'pending'}
                        </span>
                        <span className="font-medium text-[#191c1e]">
                          {item.provisions.greaseTrapExhaust}
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Electrical Provision */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Electrical Supply</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0] font-data-mono font-medium text-[#191c1e]">
                      {item.provisions.electrical}
                    </td>
                  ))}
                </tr>

                {/* Outdoor Refreshment Area (Al Fresco) */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Al Fresco Seating</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0]">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded font-semibold text-[11px] ${
                          item.provisions.alFresco
                            ? 'bg-[#b0f0d6] text-[#003527]'
                            : 'bg-[#eceef0] text-[#707974]'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[14px]">
                          {item.provisions.alFresco ? 'done' : 'close'}
                        </span>
                        {item.provisions.alFresco ? 'Yes (URA Approved)' : 'No'}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* Gas Supply */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Gas Provision</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0] text-[#191c1e]">
                      {item.provisions.gasSupply}
                    </td>
                  ))}
                </tr>

                {/* 4. ACCESSIBILITY & SURROUNDINGS */}
                <tr className="bg-[#f2f4f6]">
                  <td
                    colSpan={comparedListings.length + 1}
                    className="p-3.5 font-bold uppercase tracking-wider text-[#003527] text-[11px] bg-[#f2f4f6]"
                  >
                    4. Accessibility &amp; Environment
                  </td>
                </tr>

                {/* Nearest MRT */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Nearest MRT</td>
                  {comparedListings.map((item) => {
                    const mrt = item.transit.find((t) => t.type === 'mrt') || item.transit[0];
                    return (
                      <td key={item.id} className="p-4 border-l border-[#eceef0]">
                        <p className="font-semibold text-[#191c1e]">{mrt.name}</p>
                        <p className="text-[11px] text-[#404944]">{mrt.detail}</p>
                      </td>
                    );
                  })}
                </tr>

                {/* Parking Access */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Parking Access</td>
                  {comparedListings.map((item) => {
                    const parking = item.transit.find((t) => t.type === 'parking') || {
                      name: 'Nearby Public Carpark',
                      detail: 'Standard street lots'
                    };
                    return (
                      <td key={item.id} className="p-4 border-l border-[#eceef0]">
                        <p className="font-semibold text-[#191c1e]">{parking.name}</p>
                        <p className="text-[11px] text-[#404944]">{parking.detail}</p>
                      </td>
                    );
                  })}
                </tr>

                {/* 5. VERDICT & ACTIONS */}
                <tr className="bg-[#f2f4f6]">
                  <td
                    colSpan={comparedListings.length + 1}
                    className="p-3.5 font-bold uppercase tracking-wider text-[#003527] text-[11px] bg-[#f2f4f6]"
                  >
                    5. Attractiveness Verdict &amp; Contact
                  </td>
                </tr>

                {/* Score & Grade */}
                <tr className="hover:bg-[#f7f9fb]">
                  <td className="p-4 font-bold text-[#404944]">Attractiveness Score</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0]">
                      <div className="flex items-center gap-2">
                        <span className="w-8 h-8 rounded-lg bg-[#003527] text-white flex items-center justify-center font-data-mono font-bold text-sm">
                          {item.letterGrade}
                        </span>
                        <div>
                          <span className="font-data-mono font-bold text-sm text-[#191c1e]">
                            {item.overallScore} / 100
                          </span>
                          <p className="text-[10px] text-[#006c49] font-semibold">
                            {item.districtComparison}
                          </p>
                        </div>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* Actions Row */}
                <tr>
                  <td className="p-4 font-bold text-[#404944] align-middle">Next Steps</td>
                  {comparedListings.map((item) => (
                    <td key={item.id} className="p-4 border-l border-[#eceef0]">
                      <div className="flex flex-col gap-2">
                        <button
                          onClick={() => onSelectForEvaluation(item)}
                          className="w-full py-2 bg-[#003527] hover:bg-[#064e3b] text-white font-bold rounded-lg text-center transition-colors cursor-pointer shadow-sm flex items-center justify-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[16px]">analytics</span>
                          <span>Evaluate Listing</span>
                        </button>
                        <button
                          onClick={() => onOpenContactAgentModal(item)}
                          className="w-full py-2 bg-[#eceef0] hover:bg-[#e6e8ea] text-[#191c1e] font-bold rounded-lg text-center transition-colors cursor-pointer border border-[#bfc9c3]/50 flex items-center justify-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[16px]">mail</span>
                          <span>Contact Agent</span>
                        </button>
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
