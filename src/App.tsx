import React, { useState } from 'react';
import { ViewType, CommercialListing } from './types';
import { INITIAL_LISTINGS, INITIAL_COMPARE_IDS } from './data/listingsData';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { CommercialListingsView } from './components/CommercialListingsView';
import { ListingEvaluationView } from './components/ListingEvaluationView';
import { CompareListingsView } from './components/CompareListingsView';

// Modals
import { MapViewModal } from './components/modals/MapViewModal';
import { ReportModal } from './components/modals/ReportModal';
import { FilterBenchmarksModal } from './components/modals/FilterBenchmarksModal';
import { ContactAgentModal } from './components/modals/ContactAgentModal';
import { MarketAnalysisModal } from './components/modals/MarketAnalysisModal';
import { InvestmentToolsModal } from './components/modals/InvestmentToolsModal';
import { UpgradePlanModal } from './components/modals/UpgradePlanModal';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('commercial-listings');
  const [listings, setListings] = useState<CommercialListing[]>(INITIAL_LISTINGS);
  const [selectedEvaluationListing, setSelectedEvaluationListing] = useState<CommercialListing>(
    INITIAL_LISTINGS[0] // 142 Amoy Street
  );
  const [comparedListingIds, setComparedListingIds] = useState<string[]>(INITIAL_COMPARE_IDS);
  const [favorites, setFavorites] = useState<string[]>(['142-amoy-street', '128-orchard-blvd']);

  // Modals state
  const [showMapViewModal, setShowMapViewModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showFilterBenchmarksModal, setShowFilterBenchmarksModal] = useState(false);
  const [contactModalListing, setContactModalListing] = useState<CommercialListing | undefined>(undefined);
  const [showContactAgentModal, setShowContactAgentModal] = useState(false);
  const [showMarketAnalysisModal, setShowMarketAnalysisModal] = useState(false);
  const [showInvestmentToolsModal, setShowInvestmentToolsModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  // Toggle favorite
  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Toggle compare property
  const handleToggleCompare = (id: string) => {
    setComparedListingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Add listing to compare
  const handleAddListingToCompare = (listing: CommercialListing) => {
    if (!comparedListingIds.includes(listing.id)) {
      setComparedListingIds((prev) => [...prev, listing.id]);
    }
  };

  // Remove listing from compare
  const handleRemoveFromCompare = (id: string) => {
    setComparedListingIds((prev) => prev.filter((item) => item !== id));
  };

  // Select a listing for evaluation screen
  const handleSelectForEvaluation = (listing: CommercialListing) => {
    setSelectedEvaluationListing(listing);
    setCurrentView('listing-evaluation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open contact agent modal
  const handleOpenContactAgent = (listing?: CommercialListing) => {
    setContactModalListing(listing || selectedEvaluationListing);
    setShowContactAgentModal(true);
  };

  // Apply custom benchmark weights
  const handleApplyBenchmarkWeights = (weights: {
    footTraffic: number;
    costPsf: number;
    provisions: number;
    demographics: number;
  }) => {
    const totalWeight = weights.footTraffic + weights.costPsf + weights.provisions + weights.demographics;
    const wTraffic = weights.footTraffic / totalWeight;
    const wCost = weights.costPsf / totalWeight;
    const wProvisions = weights.provisions / totalWeight;
    const wDemo = weights.demographics / totalWeight;

    setListings((prev) =>
      prev.map((item) => {
        const trafficScore = item.categoryBreakdown.find((c) => c.category.includes('Foot'))?.score || 85;
        const costScore = item.categoryBreakdown.find((c) => c.category.includes('Cost'))?.score || 75;
        const provScore = item.categoryBreakdown.find((c) => c.category.includes('F&B'))?.score || 80;
        const demoScore = item.demographics.pmebsPct > 50 ? 90 : 75;

        const newScore = Math.round(
          trafficScore * wTraffic +
            costScore * wCost +
            provScore * wProvisions +
            demoScore * wDemo
        );

        let letterGrade: 'A' | 'B' | 'C' | 'D' = 'C';
        if (newScore >= 85) letterGrade = 'A';
        else if (newScore >= 70) letterGrade = 'B';
        else if (newScore >= 55) letterGrade = 'C';
        else letterGrade = 'D';

        return {
          ...item,
          overallScore: newScore,
          letterGrade
        };
      })
    );
  };

  // Shortlisted compared listings objects
  const comparedListings = listings.filter((l) => comparedListingIds.includes(l.id));

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] flex flex-col font-sans selection:bg-[#003527] selection:text-white">
      {/* Sticky Header */}
      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
        onOpenUpgradeModal={() => setShowUpgradeModal(true)}
        onOpenReportModal={() => setShowReportModal(true)}
        onOpenInvestmentTools={() => setShowInvestmentToolsModal(true)}
        compareCount={comparedListingIds.length}
      />

      {/* Main Layout Area */}
      <div className="flex flex-1 pt-16">
        {/* Desktop Fixed Sidebar */}
        <div className="hidden lg:block w-72 shrink-0">
          <Sidebar
            currentView={currentView}
            onNavigate={setCurrentView}
            onOpenUpgradeModal={() => setShowUpgradeModal(true)}
            compareCount={comparedListingIds.length}
          />
        </div>

        {/* Dynamic Main View */}
        <main className="flex-1 min-w-0 pb-20 lg:pb-12 overflow-x-hidden">
          {currentView === 'commercial-listings' && (
            <CommercialListingsView
              listings={listings}
              onSelectForEvaluation={handleSelectForEvaluation}
              onToggleCompare={handleToggleCompare}
              comparedListingIds={comparedListingIds}
              onOpenMapView={() => setShowMapViewModal(true)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {currentView === 'listing-evaluation' && (
            <ListingEvaluationView
              currentListing={selectedEvaluationListing}
              allListings={listings}
              onSelectListing={(listing) => setSelectedEvaluationListing(listing)}
              onToggleCompare={handleToggleCompare}
              isCompared={comparedListingIds.includes(selectedEvaluationListing.id)}
              onOpenReportModal={() => setShowReportModal(true)}
              onNavigateToCompare={() => setCurrentView('compare-listings')}
            />
          )}

          {currentView === 'compare-listings' && (
            <CompareListingsView
              comparedListings={comparedListings}
              allListings={listings}
              onRemoveFromCompare={handleRemoveFromCompare}
              onAddListingToCompare={handleAddListingToCompare}
              onSelectForEvaluation={handleSelectForEvaluation}
              onOpenReportModal={() => setShowReportModal(true)}
              onOpenContactAgentModal={handleOpenContactAgent}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-t border-[#bfc9c3]/50 flex items-center justify-around z-40 px-2 shadow-lg">
        <button
          onClick={() => setCurrentView('commercial-listings')}
          className={`flex flex-col items-center justify-center p-1 ${
            currentView === 'commercial-listings' ? 'text-[#003527] font-bold' : 'text-[#707974]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">storefront</span>
          <span className="text-[10px] mt-0.5">Listings</span>
        </button>

        <button
          onClick={() => setCurrentView('listing-evaluation')}
          className={`flex flex-col items-center justify-center p-1 ${
            currentView === 'listing-evaluation' ? 'text-[#003527] font-bold' : 'text-[#707974]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">analytics</span>
          <span className="text-[10px] mt-0.5">Evaluate</span>
        </button>

        <button
          onClick={() => setCurrentView('compare-listings')}
          className={`flex flex-col items-center justify-center p-1 relative ${
            currentView === 'compare-listings' ? 'text-[#003527] font-bold' : 'text-[#707974]'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">compare_arrows</span>
          <span className="text-[10px] mt-0.5">Compare</span>
          {comparedListingIds.length > 0 && (
            <span className="absolute top-1 right-2 w-4 h-4 rounded-full bg-[#003527] text-white text-[9px] font-bold flex items-center justify-center">
              {comparedListingIds.length}
            </span>
          )}
        </button>
      </div>

      {/* Interactive Modals */}
      {showMapViewModal && (
        <MapViewModal
          listings={listings}
          onClose={() => setShowMapViewModal(false)}
          onSelectListing={handleSelectForEvaluation}
          onToggleCompare={handleToggleCompare}
          comparedListingIds={comparedListingIds}
        />
      )}

      {showReportModal && (
        <ReportModal
          currentListing={selectedEvaluationListing}
          onClose={() => setShowReportModal(false)}
        />
      )}

      {showFilterBenchmarksModal && (
        <FilterBenchmarksModal
          onClose={() => setShowFilterBenchmarksModal(false)}
          onApply={handleApplyBenchmarkWeights}
        />
      )}

      {showContactAgentModal && (
        <ContactAgentModal
          listing={contactModalListing}
          onClose={() => setShowContactAgentModal(false)}
        />
      )}

      {showMarketAnalysisModal && (
        <MarketAnalysisModal onClose={() => setShowMarketAnalysisModal(false)} />
      )}

      {showInvestmentToolsModal && (
        <InvestmentToolsModal onClose={() => setShowInvestmentToolsModal(false)} />
      )}

      {showUpgradeModal && (
        <UpgradePlanModal onClose={() => setShowUpgradeModal(false)} />
      )}
    </div>
  );
}
