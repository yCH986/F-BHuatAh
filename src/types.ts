export type ViewType = 
  | 'commercial-listings' 
  | 'listing-evaluation' 
  | 'compare-listings';

export interface ComparableLease {
  property: string;
  sizeSqft: number;
  ratePsf: number;
  term: string;
  status: 'Closed' | 'Active' | 'Under Offer';
  isSubject?: boolean;
}

export interface TrafficHourData {
  label: string;
  percentage: number;
  highlight?: boolean;
}

export interface PointOfInterest {
  name: string;
  distance: string;
  category?: string;
}

export interface TransitAccess {
  name: string;
  type: 'mrt' | 'bus' | 'parking';
  detail: string;
}

export interface FutureDevelopment {
  timeline: string;
  title: string;
  description: string;
}

export interface CategoryGrade {
  category: string;
  grade: 'A' | 'B' | 'C' | 'D';
  title: string;
  description: string;
  score: number;
}

export interface CommercialListing {
  id: string;
  title: string;
  unit: string;
  address: string;
  district: string;
  zone: string;
  type: 'Grade A' | 'Conservation' | 'Mall' | 'Suburban' | 'Shophouse';
  imageUrl: string;
  imageAlt: string;
  monthlyRent: number;
  sizeSqft: number;
  psf: number;
  rating: number; // e.g. 9.2
  overallScore: number; // e.g. 88
  letterGrade: 'A' | 'B' | 'C' | 'D';
  districtComparison: string; // e.g. "Top 5% in district"
  districtTrend: 'up' | 'flat' | 'down';
  isHot?: boolean;
  isTopMatch?: boolean;
  minLeaseTerm: string;
  
  // Amenities & Tags
  amenities: string[];
  
  // Evaluation 7 Key Factors
  // 1. Demographics
  demographics: {
    pmebsPct: number;
    residentsPct: number;
    touristsPct: number;
    primaryPersona: string[];
    keyInsight: string;
  };
  
  // 2. Foot Traffic
  footTraffic: {
    peakVolumePaxHr: number;
    peakTime: string;
    vsDistrictAvgPct: number;
    dailyFootfall: number;
    footfallYoY: string;
    footfallTrend: 'up' | 'flat' | 'down';
    sparklineData: number[];
    hourlyDistribution: TrafficHourData[];
  };
  
  // 3. Nearby Competition
  competition: {
    totalNearbyOutlets: number;
    radius: string;
    barsPubsPct: number;
    cafesPct: number;
    fineDiningPct: number;
    fastCasualPct?: number;
    saturationSummary: string;
  };
  
  // 4. Transportation Access
  transit: TransitAccess[];
  
  // 5. Points of Interest
  pointsOfInterest: PointOfInterest[];
  
  // 6. Average Lease & Comparables
  leaseAnalysis: {
    estLeaseValuePsf: number;
    estMonthlyTotal: number;
    districtPercentileText: string;
    districtPercentileValue: number;
    comparableLeases: ComparableLease[];
  };
  
  // 7. Future Developments
  futureDevelopments: FutureDevelopment[];
  
  // F&B Provisions
  provisions: {
    greaseTrapExhaust: string;
    greaseTrapStatus: 'fully-fitted' | 'none' | 'pre-provisioned';
    electrical: string;
    liquorLicense: string;
    alFresco: boolean;
    gasSupply: string;
  };
  
  // Grading category breakdown
  categoryBreakdown: CategoryGrade[];
}

export interface FilterState {
  searchQuery: string;
  minRent: number;
  maxRent: number;
  zone: string;
  minSize: number;
  propertyType: string;
  mustHaveGreaseTrap: boolean;
  mustHaveHighFootfall: boolean;
  mustHaveAlFresco: boolean;
}
