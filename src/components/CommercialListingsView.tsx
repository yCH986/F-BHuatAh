import React, { useState } from 'react';
import { CommercialListing, FilterState } from '../types';

interface CommercialListingsViewProps {
  listings: CommercialListing[];
  onSelectForEvaluation: (listing: CommercialListing) => void;
  onToggleCompare: (listingId: string) => void;
  comparedListingIds: string[];
  onOpenMapView: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
}

export const CommercialListingsView: React.FC<CommercialListingsViewProps> = ({
  listings,
  onSelectForEvaluation,
  onToggleCompare,
  comparedListingIds,
  onOpenMapView,
  favorites,
  onToggleFavorite
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    rentRange: 'Rent: $10k - $25k',
    zone: 'Zone: Core Central Region',
    size: 'Size: > 1,500 sqft'
  });
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filterType, setFilterType] = useState('All');
  const [visibleCount, setVisibleCount] = useState(8);
  const [selectedDetailsListing, setSelectedDetailsListing] = useState<CommercialListing | null>(null);

  // Filter listings
  const filteredListings = listings.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.district.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filterType !== 'All' && item.type !== filterType) {
      return false;
    }

    return true;
  });

  const removeFilter = (key: keyof typeof activeFilters) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const clearAllFilters = () => {
    setActiveFilters({} as typeof activeFilters);
    setSearchQuery('');
    setFilterType('All');
  };

  return (
    <div className="flex flex-col w-full relative">
      {/* Sticky Header with Title and Search/Actions */}
      <div className="sticky top-16 z-30 bg-[#f7f9fb]/90 backdrop-blur-md px-6 lg:px-10 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm border-b border-[#eceef0]">
        <div className="flex flex-col gap-1">
          <h1 className="text-[32px] lg:text-[36px] font-bold text-[#191c1e] tracking-tight leading-tight">
            Commercial Listings
          </h1>
          <p className="text-[14px] text-[#404944] max-w-2xl leading-normal">
            Browse premium F&amp;B retail spaces curated for optimal foot traffic and demographic alignment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          {/* Search bar */}
          <div className="relative flex-grow lg:flex-grow-0 lg:w-72">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#707974] text-[20px]">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search locations, building names..."
              className="w-full bg-[#f2f4f6] text-[#191c1e] text-[14px] pl-10 pr-4 py-2.5 rounded-lg outline-none focus:ring-2 focus:ring-[#003527]/40 border border-[#bfc9c3]/40 transition-all placeholder:text-[#707974]"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#707974] hover:text-[#191c1e]"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
          </div>

          {/* Filter button */}
          <button
            onClick={() => setShowFilterModal(true)}
            className="bg-[#eceef0] hover:bg-[#e6e8ea] text-[#191c1e] flex items-center gap-2 px-4 py-2.5 rounded-lg transition-colors text-[14px] font-semibold cursor-pointer border border-[#bfc9c3]/40 shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">tune</span>
            <span>Filters</span>
            <span className="bg-[#003527] text-white font-data-mono text-[11px] px-2 py-0.5 rounded-full ml-1 font-bold">
              {Object.keys(activeFilters).length + (filterType !== 'All' ? 1 : 0)}
            </span>
          </button>

          {/* Map View button */}
          <button
            onClick={onOpenMapView}
            className="bg-[#003527] hover:bg-[#064e3b] text-white flex items-center gap-2 px-5 py-2.5 rounded-lg shadow-md transition-all text-[14px] font-semibold cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">map</span>
            <span>Map View</span>
          </button>
        </div>
      </div>

      {/* Active Filter Chips */}
      <div className="px-6 lg:px-10 py-3 bg-[#f7f9fb] border-b border-[#eceef0] flex flex-wrap gap-2 items-center z-20">
        <span className="text-[12px] font-bold text-[#404944] uppercase tracking-wider mr-2">
          Active Filters:
        </span>

        {activeFilters.rentRange && (
          <div className="flex items-center gap-2 bg-[#e6e8ea] px-3 py-1.5 rounded-full text-[13px] text-[#191c1e] border border-[#bfc9c3]/50">
            <span>{activeFilters.rentRange}</span>
            <button
              onClick={() => removeFilter('rentRange')}
              className="text-[#404944] hover:text-[#ba1a1a] transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">close</span>
            </button>
          </div>
        )}

        {activeFilters.zone && (
          <div className="flex items-center gap-2 bg-[#e6e8ea] px-3 py-1.5 rounded-full text-[13px] text-[#191c1e] border border-[#bfc9c3]/50">
            <span>{activeFilters.zone}</span>
            <button
              onClick={() => removeFilter('zone')}
              className="text-[#404944] hover:text-[#ba1a1a] transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">close</span>
            </button>
          </div>
        )}

        {activeFilters.size && (
          <div className="flex items-center gap-2 bg-[#e6e8ea] px-3 py-1.5 rounded-full text-[13px] text-[#191c1e] border border-[#bfc9c3]/50">
            <span>{activeFilters.size}</span>
            <button
              onClick={() => removeFilter('size')}
              className="text-[#404944] hover:text-[#ba1a1a] transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">close</span>
            </button>
          </div>
        )}

        {filterType !== 'All' && (
          <div className="flex items-center gap-2 bg-[#b0f0d6]/60 text-[#002117] px-3 py-1.5 rounded-full text-[13px] font-semibold border border-[#95d3ba]">
            <span>Type: {filterType}</span>
            <button
              onClick={() => setFilterType('All')}
              className="hover:text-[#ba1a1a] transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">close</span>
            </button>
          </div>
        )}

        <button
          onClick={clearAllFilters}
          className="text-[12px] font-bold text-[#003527] hover:underline transition-colors ml-2 cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* Grid of Listings */}
      <div className="px-6 lg:px-10 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.slice(0, visibleCount).map((item) => {
            const isCompared = comparedListingIds.includes(item.id);
            const isFavorite = favorites.includes(item.id);

            return (
              <div
                key={item.id}
                className="group relative flex flex-col bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-[#bfc9c3]/40"
              >
                {/* Property Image Header */}
                <div className="relative h-56 w-full overflow-hidden bg-[#e0e3e5]">
                  <img
                    alt={item.imageAlt}
                    src={item.imageUrl}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                    loading="lazy"
                  />

                  {/* Hot Listing Badge */}
                  {item.isHot && (
                    <div className="absolute top-3 left-3 bg-[#ba1a1a] text-white px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase shadow-md flex items-center gap-1">
                      <span className="material-symbols-outlined text-[13px]">
                        local_fire_department
                      </span>
                      Hot Listing
                    </div>
                  )}

                  {/* Favorite Toggle */}
                  <button
                    onClick={() => onToggleFavorite(item.id)}
                    className={`absolute top-3 right-3 p-2 bg-white/85 backdrop-blur-sm rounded-full transition-colors shadow-sm cursor-pointer ${
                      isFavorite ? 'text-[#ba1a1a]' : 'text-[#404944] hover:text-[#ba1a1a]'
                    }`}
                    title={isFavorite ? 'Remove favorite' : 'Add to favorites'}
                  >
                    <span className={`material-symbols-outlined text-[18px] ${isFavorite ? 'fill-1' : ''}`}>
                      favorite
                    </span>
                  </button>

                  {/* Image Gradient Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />

                  {/* Overlay Tags */}
                  <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5 z-10">
                    <span className="bg-white/90 backdrop-blur-md text-[#003527] font-bold text-[11px] px-2 py-0.5 rounded uppercase tracking-wider shadow-sm">
                      {item.type}
                    </span>
                    <span className="bg-white/90 backdrop-blur-md text-[#191c1e] text-[11px] font-medium px-2 py-0.5 rounded shadow-sm">
                      {item.zone.includes('Core') ? 'CBD' : item.zone}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex flex-col flex-grow relative">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-[18px] font-bold text-[#191c1e] line-clamp-1 group-hover:text-[#003527] transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1 bg-[#eceef0] text-[#191c1e] px-1.5 py-0.5 rounded text-xs font-data-mono font-bold">
                      <span className="material-symbols-outlined text-[14px] text-[#006c49]">
                        star
                      </span>
                      {item.rating}
                    </div>
                  </div>

                  <p className="text-[13px] text-[#404944] flex items-center gap-1 mb-4">
                    <span className="material-symbols-outlined text-[16px] text-[#003527]">
                      location_on
                    </span>
                    <span className="line-clamp-1">{item.address}</span>
                  </p>

                  {/* Rent & Size Details */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-[#404944] uppercase tracking-wide">
                        Monthly Rent
                      </span>
                      <span className="font-data-mono text-[16px] text-[#191c1e] font-bold tracking-tight">
                        ${item.monthlyRent.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-[#404944] uppercase tracking-wide">
                        Size
                      </span>
                      <span className="font-data-mono text-[16px] text-[#191c1e] font-bold tracking-tight">
                        {item.sizeSqft.toLocaleString()}{' '}
                        <span className="text-xs font-normal text-[#404944]">sqft</span>
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-[#bfc9c3]/30 mb-4" />

                  {/* Amenities Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                    {item.amenities.slice(0, 2).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="flex items-center gap-1 text-[11px] font-semibold text-[#006c49] bg-[#6cf8bb]/30 px-2 py-1 rounded"
                      >
                        <span className="material-symbols-outlined text-[13px]">
                          {amenity.includes('Footfall')
                            ? 'directions_walk'
                            : amenity.includes('Grease') || amenity.includes('F&B')
                            ? 'restaurant'
                            : amenity.includes('Nightlife')
                            ? 'liquor'
                            : amenity.includes('Al Fresco')
                            ? 'outdoor_grill'
                            : amenity.includes('MRT')
                            ? 'train'
                            : 'verified'}
                        </span>
                        {amenity}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 w-full mt-auto">
                    <button
                      onClick={() => setSelectedDetailsListing(item)}
                      className="flex-grow bg-[#eceef0] hover:bg-[#e6e8ea] text-[#191c1e] font-semibold text-[13px] py-2.5 rounded-lg text-center shadow-sm transition-colors cursor-pointer border border-[#bfc9c3]/40"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => onSelectForEvaluation(item)}
                      className="flex-grow bg-[#003527] hover:bg-[#064e3b] text-white font-semibold text-[13px] py-2.5 rounded-lg text-center shadow-md relative overflow-hidden group/btn cursor-pointer transition-all"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-1">
                        Evaluate
                        <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                      </span>
                    </button>
                  </div>

                  {/* Quick Compare Checkbox */}
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#404944] pt-1">
                    <label className="flex items-center gap-1.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={isCompared}
                        onChange={() => onToggleCompare(item.id)}
                        className="rounded accent-[#003527] cursor-pointer"
                      />
                      <span>Compare Listing</span>
                    </label>
                    <span className="font-data-mono text-[11px] text-[#006c49] font-bold">
                      ${item.psf.toFixed(2)} PSF
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        {visibleCount < filteredListings.length && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 4)}
              className="flex items-center gap-2 bg-[#e0e3e5] text-[#191c1e] px-6 py-3 rounded-full hover:bg-[#d8dadc] transition-colors text-[14px] font-semibold shadow-sm cursor-pointer"
            >
              <span>Load More Listings</span>
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-[#bfc9c3]/50 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center pb-4 border-b border-[#eceef0]">
              <h3 className="text-[18px] font-bold text-[#191c1e] flex items-center gap-2">
                <span className="material-symbols-outlined text-[#003527]">tune</span>
                Filter Commercial Space
              </h3>
              <button
                onClick={() => setShowFilterModal(false)}
                className="p-1 text-[#707974] hover:text-[#191c1e] rounded-full"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="py-4 space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                  Property Classification
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['All', 'Conservation', 'Grade A', 'Mall', 'Suburban', 'Shophouse'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setFilterType(type)}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all ${
                        filterType === type
                          ? 'bg-[#003527] text-white border-[#003527]'
                          : 'bg-[#f7f9fb] text-[#191c1e] border-[#bfc9c3]/50 hover:bg-[#e6e8ea]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                  Zone / District
                </label>
                <select className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 text-sm">
                  <option>Core Central Region (CBD / Orchard / Marina)</option>
                  <option>Rest of Central Region (East Coast / Bugis)</option>
                  <option>Outside Central Region (Suburban Clusters)</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                    Monthly Rent Range
                  </label>
                  <select className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 text-sm">
                    <option>$10,000 - $25,000 / mo</option>
                    <option>Under $10,000 / mo</option>
                    <option>$25,000 - $50,000 / mo</option>
                    <option>$50,000+ / mo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#404944] uppercase mb-1">
                    Min Floor Space
                  </label>
                  <select className="w-full p-2.5 rounded-lg bg-[#f7f9fb] border border-[#bfc9c3]/60 text-sm">
                    <option>&gt; 1,500 sqft</option>
                    <option>&gt; 1,000 sqft</option>
                    <option>&gt; 2,000 sqft</option>
                    <option>Any Size</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#404944] uppercase mb-2">
                  Mandatory F&amp;B Provisions
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs text-[#191c1e]">
                    <input type="checkbox" defaultChecked className="accent-[#003527]" />
                    <span>Pre-approved Grease Trap &amp; Exhaust Ducting</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#191c1e]">
                    <input type="checkbox" defaultChecked className="accent-[#003527]" />
                    <span>High Daytime or Evening Foot Traffic Index</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs text-[#191c1e]">
                    <input type="checkbox" className="accent-[#003527]" />
                    <span>Outdoor Refreshment Area (URA Al Fresco approved)</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#eceef0] flex justify-end gap-3">
              <button
                onClick={() => setShowFilterModal(false)}
                className="px-4 py-2 rounded-lg bg-[#eceef0] text-[#191c1e] text-xs font-bold hover:bg-[#e6e8ea]"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowFilterModal(false)}
                className="px-5 py-2 rounded-lg bg-[#003527] text-white text-xs font-bold hover:bg-[#064e3b] shadow-sm"
              >
                Apply 3 Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Property Details Modal */}
      {selectedDetailsListing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-[#bfc9c3]/50 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start pb-4 border-b border-[#eceef0]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#006c49] bg-[#b0f0d6]/50 px-2 py-0.5 rounded">
                  {selectedDetailsListing.type}
                </span>
                <h2 className="text-[22px] font-bold text-[#191c1e] mt-1">
                  {selectedDetailsListing.title} {selectedDetailsListing.unit}
                </h2>
                <p className="text-xs text-[#404944] flex items-center gap-1 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">location_on</span>
                  {selectedDetailsListing.address}
                </p>
              </div>
              <button
                onClick={() => setSelectedDetailsListing(null)}
                className="p-1.5 text-[#707974] hover:text-[#191c1e] rounded-full"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="py-4 space-y-4">
              <div className="h-56 rounded-xl overflow-hidden">
                <img
                  src={selectedDetailsListing.imageUrl}
                  alt={selectedDetailsListing.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 p-4 bg-[#f2f4f6] rounded-xl border border-[#bfc9c3]/40">
                <div>
                  <span className="text-[10px] font-bold text-[#404944] uppercase">Monthly Rent</span>
                  <p className="font-data-mono text-[16px] font-bold text-[#191c1e]">
                    ${selectedDetailsListing.monthlyRent.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#404944] uppercase">Price PSF</span>
                  <p className="font-data-mono text-[16px] font-bold text-[#003527]">
                    ${selectedDetailsListing.psf.toFixed(2)}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] font-bold text-[#404944] uppercase">Floor Area</span>
                  <p className="font-data-mono text-[16px] font-bold text-[#191c1e]">
                    {selectedDetailsListing.sizeSqft.toLocaleString()} sqft
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#191c1e] uppercase tracking-wide mb-2">
                  Key Investment Summary
                </h4>
                <p className="text-xs text-[#404944] leading-relaxed">
                  {selectedDetailsListing.demographics.keyInsight}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-[#191c1e] uppercase tracking-wide mb-2">
                  Provisions &amp; Utilities
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-[#f7f9fb] rounded-lg border border-[#bfc9c3]/30">
                    <span className="text-[#707974] block text-[10px]">Exhaust &amp; Grease Trap</span>
                    <span className="font-semibold text-[#191c1e]">
                      {selectedDetailsListing.provisions.greaseTrapExhaust}
                    </span>
                  </div>
                  <div className="p-2.5 bg-[#f7f9fb] rounded-lg border border-[#bfc9c3]/30">
                    <span className="text-[#707974] block text-[10px]">Electrical Provision</span>
                    <span className="font-semibold text-[#191c1e]">
                      {selectedDetailsListing.provisions.electrical}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#eceef0] flex justify-between items-center">
              <button
                onClick={() => {
                  onToggleCompare(selectedDetailsListing.id);
                }}
                className="text-xs font-bold text-[#003527] hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {comparedListingIds.includes(selectedDetailsListing.id)
                    ? 'check_box'
                    : 'add_box'}
                </span>
                {comparedListingIds.includes(selectedDetailsListing.id)
                  ? 'In Comparison'
                  : 'Add to Compare'}
              </button>

              <button
                onClick={() => {
                  const item = selectedDetailsListing;
                  setSelectedDetailsListing(null);
                  onSelectForEvaluation(item);
                }}
                className="px-6 py-2.5 bg-[#003527] hover:bg-[#064e3b] text-white text-xs font-bold rounded-lg shadow-md flex items-center gap-1.5"
              >
                <span>Run Full Evaluation</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
