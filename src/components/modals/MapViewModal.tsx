import React, { useState } from 'react';
import { CommercialListing } from '../../types';

interface MapViewModalProps {
  listings: CommercialListing[];
  onClose: () => void;
  onSelectListing: (listing: CommercialListing) => void;
  onToggleCompare: (id: string) => void;
  comparedListingIds: string[];
}

export const MapViewModal: React.FC<MapViewModalProps> = ({
  listings,
  onClose,
  onSelectListing,
  onToggleCompare,
  comparedListingIds
}) => {
  const [selectedPinListing, setSelectedPinListing] = useState<CommercialListing | null>(listings[0]);
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [activeDistrictFilter, setActiveDistrictFilter] = useState('All');

  // Realistic pin coordinates on the Singapore SVG canvas (width: 800, height: 500)
  const pinPositions: Record<string, { x: number; y: number }> = {
    '142-amoy-street': { x: 395, y: 280 },
    'oue-downtown': { x: 420, y: 310 },
    'tanjong-pagar-shophouse': { x: 375, y: 300 },
    'suntec-city': { x: 450, y: 240 },
    'katong-v': { x: 620, y: 260 },
    '128-orchard-blvd': { x: 330, y: 220 },
    '45-keong-saik': { x: 360, y: 285 },
    'vivocity-b2': { x: 320, y: 360 },
    '45-haji-lane': { x: 470, y: 215 },
    'orchard-central': { x: 365, y: 230 }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-5xl w-full h-[85vh] shadow-2xl border border-[#bfc9c3]/50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-4 px-6 bg-[#f7f9fb] border-b border-[#eceef0] flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-[24px] text-[#003527]">map</span>
            <div>
              <h2 className="text-lg font-bold text-[#191c1e] leading-tight">
                Singapore Commercial F&amp;B GIS Map
              </h2>
              <p className="text-xs text-[#404944]">
                Footfall intensity, URA zoning, and listed prime retail spaces
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors flex items-center gap-1.5 cursor-pointer ${
                showHeatmap
                  ? 'bg-[#003527] text-white border-[#003527]'
                  : 'bg-white text-[#404944] border-[#bfc9c3]/60'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
              <span>{showHeatmap ? 'Heatmap: On' : 'Heatmap: Off'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-[#707974] hover:text-[#191c1e] hover:bg-[#eceef0] rounded-full transition-colors"
            >
              <span className="material-symbols-outlined text-[22px]">close</span>
            </button>
          </div>
        </div>

        {/* Main Map + Side Panel Content */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
          {/* Map Area */}
          <div className="flex-1 relative bg-[#e5ebdf] overflow-hidden flex items-center justify-center select-none">
            <svg
              viewBox="0 0 800 500"
              className="w-full h-full object-cover"
              style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.05))' }}
            >
              {/* Singapore Outline / Land Mass */}
              <path
                d="M 120 200 C 140 160, 200 130, 300 120 C 450 110, 600 130, 720 190 C 760 210, 780 240, 760 270 C 720 320, 650 340, 560 350 C 480 360, 420 370, 350 360 C 270 350, 200 360, 150 330 C 100 300, 90 240, 120 200 Z"
                fill="#d2dec8"
                stroke="#b8c9ad"
                strokeWidth="3"
              />

              {/* Sentosa Island */}
              <path
                d="M 300 375 C 330 370, 360 380, 350 395 C 330 405, 290 400, 300 375 Z"
                fill="#cad6bf"
                stroke="#b8c9ad"
                strokeWidth="2"
              />

              {/* Major Roads / Expressway grid */}
              <path d="M 150 240 Q 380 260 700 210" stroke="#ffffff" strokeWidth="8" fill="none" opacity="0.8" />
              <path d="M 380 130 Q 390 280 400 350" stroke="#ffffff" strokeWidth="7" fill="none" opacity="0.8" />
              <path d="M 460 140 Q 450 250 440 330" stroke="#ffffff" strokeWidth="6" fill="none" opacity="0.8" />
              <path d="M 280 180 Q 400 230 650 280" stroke="#ffffff" strokeWidth="5" fill="none" opacity="0.7" />

              {/* Heatmap intensity zones */}
              {showHeatmap && (
                <g className="transition-opacity duration-500">
                  {/* CBD / Tanjong Pagar / Marina Bay Intense Cluster */}
                  <circle cx="395" cy="285" r="70" fill="#10b981" opacity="0.35" className="animate-pulse" />
                  <circle cx="395" cy="285" r="45" fill="#f59e0b" opacity="0.4" />
                  <circle cx="395" cy="285" r="25" fill="#ef4444" opacity="0.5" />

                  {/* Orchard Road Cluster */}
                  <circle cx="350" cy="225" r="50" fill="#10b981" opacity="0.35" />
                  <circle cx="350" cy="225" r="30" fill="#f59e0b" opacity="0.4" />

                  {/* Bugis / Kampong Glam */}
                  <circle cx="465" cy="220" r="40" fill="#10b981" opacity="0.35" />

                  {/* East Coast / Katong */}
                  <circle cx="620" cy="260" r="35" fill="#10b981" opacity="0.3" />

                  {/* HarbourFront */}
                  <circle cx="325" cy="360" r="35" fill="#10b981" opacity="0.35" />
                </g>
              )}

              {/* District Labels */}
              <text x="395" y="325" fill="#003527" fontSize="12" fontWeight="bold" textAnchor="middle">
                CBD / D01-02
              </text>
              <text x="340" y="200" fill="#003527" fontSize="11" fontWeight="bold" textAnchor="middle">
                Orchard (D09)
              </text>
              <text x="475" y="195" fill="#003527" fontSize="11" fontWeight="bold" textAnchor="middle">
                Bugis (D07)
              </text>
              <text x="630" y="240" fill="#003527" fontSize="11" fontWeight="bold" textAnchor="middle">
                Katong (D15)
              </text>
              <text x="325" y="390" fill="#003527" fontSize="10" fontWeight="bold" textAnchor="middle">
                HarbourFront
              </text>
            </svg>

            {/* Property Pins */}
            {listings.map((item) => {
              const pos = pinPositions[item.id] || { x: 400, y: 250 };
              const isSelected = selectedPinListing?.id === item.id;

              return (
                <div
                  key={item.id}
                  style={{ left: `${(pos.x / 800) * 100}%`, top: `${(pos.y / 500) * 100}%` }}
                  onClick={() => setSelectedPinListing(item)}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 group"
                >
                  <div
                    className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold shadow-lg transition-transform ${
                      isSelected
                        ? 'bg-[#003527] text-white scale-125 ring-3 ring-[#6cf8bb] z-40'
                        : 'bg-white text-[#191c1e] hover:scale-110 border border-[#bfc9c3]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[14px]">
                      {item.type === 'Conservation' ? 'roofing' : item.type === 'Mall' ? 'mall' : 'storefront'}
                    </span>
                    <span className="font-data-mono">${(item.monthlyRent / 1000).toFixed(0)}k</span>
                  </div>
                </div>
              );
            })}

            {/* Legend Overlay */}
            <div className="absolute bottom-3 left-3 bg-white/95 backdrop-blur-md p-2.5 rounded-xl border border-[#bfc9c3]/50 shadow-md text-xs z-30">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#404944] block mb-1">
                Footfall Density Legend
              </span>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444]"></span>
                  <span className="text-[11px]">High (4,000+ pax/hr)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#f59e0b]"></span>
                  <span className="text-[11px]">Moderate</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10b981]"></span>
                  <span className="text-[11px]">Neighborhood</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Selected Property Card */}
          {selectedPinListing && (
            <div className="w-full md:w-80 bg-white border-t md:border-t-0 md:border-l border-[#eceef0] p-5 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="h-36 rounded-xl overflow-hidden mb-3 relative">
                  <img
                    src={selectedPinListing.imageUrl}
                    alt={selectedPinListing.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 bg-[#003527] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                    Score: {selectedPinListing.overallScore}/100
                  </span>
                </div>

                <h3 className="text-base font-bold text-[#191c1e] leading-snug">
                  {selectedPinListing.title}
                </h3>
                <p className="text-xs text-[#404944] mt-0.5">{selectedPinListing.address}</p>

                <div className="grid grid-cols-2 gap-2 mt-4 p-3 bg-[#f7f9fb] rounded-lg text-xs">
                  <div>
                    <span className="text-[10px] text-[#707974] uppercase block">Monthly Rent</span>
                    <span className="font-bold text-[#191c1e] font-data-mono">
                      ${selectedPinListing.monthlyRent.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#707974] uppercase block">Size</span>
                    <span className="font-bold text-[#191c1e] font-data-mono">
                      {selectedPinListing.sizeSqft} sqft
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#707974] uppercase block">Price PSF</span>
                    <span className="font-bold text-[#003527] font-data-mono">
                      ${selectedPinListing.psf.toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#707974] uppercase block">Peak Traffic</span>
                    <span className="font-bold text-[#191c1e] font-data-mono">
                      {selectedPinListing.footTraffic.peakVolumePaxHr} pax/hr
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <span className="text-[10px] font-bold uppercase text-[#404944] block mb-1">
                    Key Demographics
                  </span>
                  <p className="text-xs text-[#191c1e] line-clamp-2">
                    {selectedPinListing.demographics.keyInsight}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-4 pt-3 border-t border-[#eceef0]">
                <button
                  onClick={() => {
                    onClose();
                    onSelectListing(selectedPinListing);
                  }}
                  className="w-full py-2.5 bg-[#003527] hover:bg-[#064e3b] text-white text-xs font-bold rounded-lg shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[16px]">analytics</span>
                  <span>Evaluate Property</span>
                </button>

                <button
                  onClick={() => onToggleCompare(selectedPinListing.id)}
                  className="w-full py-2 bg-[#eceef0] hover:bg-[#e6e8ea] text-[#191c1e] text-xs font-bold rounded-lg transition-colors border border-[#bfc9c3]/50 flex items-center justify-center gap-1"
                >
                  <span className="material-symbols-outlined text-[16px]">compare_arrows</span>
                  <span>
                    {comparedListingIds.includes(selectedPinListing.id)
                      ? 'In Comparison'
                      : 'Add to Comparison'}
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
