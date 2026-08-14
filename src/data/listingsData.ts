import { CommercialListing } from '../types';

export const INITIAL_LISTINGS: CommercialListing[] = [
  {
    id: '142-amoy-street',
    title: '142 Amoy Street',
    unit: '#02-01',
    address: '142 Amoy Street, #02-01',
    district: 'Chinatown / Tanjong Pagar District (D01)',
    zone: 'Core Central Region',
    type: 'Conservation',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCnZD-XwL3HFg9bVlyysIDtCgyGYNKlFUk0JCBz2ZOuRuRlyohzUzl7ZPW-3dc3GyBunatLJRHbedySw3HJ70YKRXE45z037zYpbgkHe9fz3IVppV7tBjAYQjFmQmMO757qHwBRTflTxLDYm6n0PlTAxVjsLeTBSSsNP2PxeOzrrC_UJV7Go6d1UMfHEg94vSRCME_JrpBb0xUcL2vgGCLKmzionTFRF2fRazvNIYQdRpiWhzA8fXI',
    imageAlt: '142 Amoy Street, prime commercial heritage conservation shophouse',
    monthlyRent: 44400,
    sizeSqft: 2400,
    psf: 18.50,
    rating: 9.3,
    overallScore: 88,
    letterGrade: 'A',
    districtComparison: 'Top 5% in district',
    districtTrend: 'up',
    isHot: true,
    isTopMatch: true,
    minLeaseTerm: '3 Years',
    amenities: ['High Footfall', 'Exhaust/Grease Trap', 'MRT Connected', 'F&B Approved'],
    demographics: {
      pmebsPct: 68,
      residentsPct: 12,
      touristsPct: 20,
      primaryPersona: ['PMEBs', '25-45 Yrs', 'Corporate Executives'],
      keyInsight: 'Highly concentrated corporate crowd. Ideal for premium quick-service lunches and high-end evening dining.'
    },
    footTraffic: {
      peakVolumePaxHr: 4250,
      peakTime: '12PM - 2PM',
      vsDistrictAvgPct: 12,
      dailyFootfall: 16800,
      footfallYoY: '+12% YoY',
      footfallTrend: 'up',
      sparklineData: [22, 28, 25, 34, 38, 42],
      hourlyDistribution: [
        { label: '8AM', percentage: 20 },
        { label: '12PM', percentage: 85, highlight: true },
        { label: '4PM', percentage: 40 },
        { label: '7PM', percentage: 75, highlight: true },
        { label: '10PM', percentage: 50 },
        { label: '2AM', percentage: 10 }
      ]
    },
    competition: {
      totalNearbyOutlets: 142,
      radius: '500m',
      barsPubsPct: 45,
      cafesPct: 30,
      fineDiningPct: 25,
      saturationSummary: 'Healthy blend of drinking establishments and lunch spots. High demand for artisanal omakase or elevated fusion concept.'
    },
    transit: [
      { name: 'Telok Ayer MRT (DT18)', type: 'mrt', detail: '3 mins walk (250m)' },
      { name: 'Tanjong Pagar MRT (EW15)', type: 'mrt', detail: '6 mins walk (500m)' },
      { name: 'Street Parking', type: 'parking', detail: 'Limited availability during peak hours.' }
    ],
    pointsOfInterest: [
      { name: 'Thian Hock Keng Temple', distance: '100m' },
      { name: 'CapitaGreen', distance: '350m' },
      { name: 'Maxwell Food Centre', distance: '400m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 18.50,
      estMonthlyTotal: 44400,
      districtPercentileText: 'Top 25% of District',
      districtPercentileValue: 75,
      comparableLeases: [
        { property: '112 Amoy St (Ground)', sizeSqft: 1850, ratePsf: 22.00, term: '3+3 Years', status: 'Closed' },
        { property: '142 Amoy St (Subject)', sizeSqft: 2400, ratePsf: 18.50, term: 'Proposed', status: 'Active', isSubject: true },
        { property: '88 Telok Ayer St', sizeSqft: 2100, ratePsf: 19.20, term: '2+2 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: 'Q3 2025', title: 'New Mixed-Use Development', description: 'Expected to increase daytime foot traffic by approx. 15% upon completion.' },
      { timeline: '2026', title: 'Pedestrianization Phase 2', description: 'Expanded weekend street closures for outdoor dining potential.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Fully Fitted (10,000 CMH)',
      greaseTrapStatus: 'fully-fitted',
      electrical: '3-Phase 100A',
      liquorLicense: 'Eligible (Category 1)',
      alFresco: true,
      gasSupply: 'Town Gas Fitted'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'A', title: 'Foot Traffic (High)', description: 'Exceptional daytime pedestrian volume due to proximity to MRT interchange.', score: 92 },
      { category: 'Cost Efficiency', grade: 'B', title: 'Cost Efficiency', description: 'Slightly above market average PSF, but justified by frontage visibility.', score: 82 },
      { category: 'F&B Suitability', grade: 'A', title: 'F&B Suitability', description: 'Pre-approved grease trap and high-capacity exhaust ducting installed.', score: 95 }
    ]
  },
  {
    id: 'oue-downtown',
    title: 'OUE Downtown Gallery',
    unit: '#01-15',
    address: '6 Shenton Way, #01-15',
    district: 'CBD / Shenton Way (D01)',
    zone: 'Core Central Region',
    type: 'Grade A',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC53Zn94zGP7V0MjWLW9SeSd1qy1vSdP2efgpl_HeNyG4_zlRK6oCUYBf7m9vaw0rAxEMEysnStpf-kPkTF7XeAss0t8KtAC-_odZ52XxOD4qUxBcFWghVijWGRCKmNTSIHGRrhvFDJeSzZhot5KvfgBiOBmerWGYaD1yhE8HWtd8MmOG7gTdv9WpLWtA6hWe7WR4sgbnRotzjhQtwr0vgjpMAPgUKXUY4gdgEdhnq0i8PETdlCUYVu',
    imageAlt: 'High-end modern commercial space with floor-to-ceiling windows, natural light',
    monthlyRent: 18500,
    sizeSqft: 2150,
    psf: 8.60,
    rating: 9.2,
    overallScore: 90,
    letterGrade: 'A',
    districtComparison: 'Top 8% in district',
    districtTrend: 'up',
    isHot: true,
    minLeaseTerm: '3 Years',
    amenities: ['High Footfall', 'Exhaust/Grease Trap', 'Grade A', 'CBD'],
    demographics: {
      pmebsPct: 82,
      residentsPct: 8,
      touristsPct: 10,
      primaryPersona: ['Corporate PMEBs', 'Financial Analysts', 'Tech Workers'],
      keyInsight: 'Heavy weekday lunch and after-work cocktail crowd with premium spending capacity.'
    },
    footTraffic: {
      peakVolumePaxHr: 3950,
      peakTime: '12PM - 2PM',
      vsDistrictAvgPct: 18,
      dailyFootfall: 18200,
      footfallYoY: '+8% YoY',
      footfallTrend: 'up',
      sparklineData: [20, 24, 28, 30, 35, 40],
      hourlyDistribution: [
        { label: '8AM', percentage: 35 },
        { label: '12PM', percentage: 95, highlight: true },
        { label: '4PM', percentage: 30 },
        { label: '7PM', percentage: 65, highlight: true },
        { label: '10PM', percentage: 25 },
        { label: '2AM', percentage: 5 }
      ]
    },
    competition: {
      totalNearbyOutlets: 98,
      radius: '500m',
      barsPubsPct: 35,
      cafesPct: 40,
      fineDiningPct: 25,
      saturationSummary: 'Moderate competition in grab-and-go lunch, strong void for premium private dining rooms.'
    },
    transit: [
      { name: 'Tanjong Pagar MRT (EW15)', type: 'mrt', detail: '4 mins walk (300m)' },
      { name: 'Shenton Way MRT (TE19)', type: 'mrt', detail: '2 mins walk (150m)' },
      { name: 'Basement Carpark', type: 'parking', detail: 'Ample season parking available.' }
    ],
    pointsOfInterest: [
      { name: 'OUE Bayfront', distance: '120m' },
      { name: 'SGX Centre', distance: '200m' },
      { name: 'Lau Pa Sat', distance: '380m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 8.60,
      estMonthlyTotal: 18500,
      districtPercentileText: 'Top 15% Value',
      districtPercentileValue: 85,
      comparableLeases: [
        { property: '6 Shenton Way #01-08', sizeSqft: 1900, ratePsf: 9.10, term: '3 Years', status: 'Closed' },
        { property: 'OUE Downtown #01-15 (Subject)', sizeSqft: 2150, ratePsf: 8.60, term: 'Proposed', status: 'Active', isSubject: true },
        { property: 'AXA Tower #01-03', sizeSqft: 2400, ratePsf: 10.50, term: '3 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: 'Q4 2025', title: 'Underground Pedestrian Link', description: 'Direct weather-proof link to Shenton Way MRT station.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Fully Fitted (8,500 CMH)',
      greaseTrapStatus: 'fully-fitted',
      electrical: '3-Phase 100A',
      liquorLicense: 'Eligible (Category 1)',
      alFresco: false,
      gasSupply: 'Town Gas Available'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'A', title: 'Foot Traffic (Corporate)', description: 'Massive concentration of banking & fintech workforce during lunch hours.', score: 94 },
      { category: 'Cost Efficiency', grade: 'A', title: 'Cost Efficiency', description: 'Very competitive PSF rate for Grade A commercial podium.', score: 90 },
      { category: 'F&B Suitability', grade: 'A', title: 'F&B Provisions', description: 'Ready grease trap and centralized exhaust shaft connected.', score: 88 }
    ]
  },
  {
    id: 'tanjong-pagar-shophouse',
    title: '128 Tanjong Pagar Rd',
    unit: 'Ground Flr',
    address: '128 Tanjong Pagar Rd / 42 Craig Road',
    district: 'Tanjong Pagar (D02)',
    zone: 'Core Central Region',
    type: 'Conservation',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDq0H3nDdnetUB6jUtJrPX2eUajVNICg_euq4Vox76rsvNDCOFkNglg07Quo-aZEfHnnDYkTFAveKm1jnzh_mlyCEAdd1nvouFyzakThho0h7JApu8Elk_Rm7DrvXHeZ4GRADGXwguJ93mUmb3ZtV6pzMjskm1H3GBLe3h78XuHmheDmee3YHgQC4XdecdTmpWgvRKkR5Qb4mp7RPQ4qonJXZQqmc14QN17aa3TzvK_XLg2Phl4TMvO',
    imageAlt: 'Chic minimalist cafe storefront in heritage shophouse district',
    monthlyRent: 12500,
    sizeSqft: 1200,
    psf: 10.40,
    rating: 8.7,
    overallScore: 84,
    letterGrade: 'B',
    districtComparison: 'Top 15% in district',
    districtTrend: 'up',
    isTopMatch: true,
    minLeaseTerm: '2 Years',
    amenities: ['Nightlife Zone', 'Al Fresco Allowed', 'Conservation', 'F&B Fitted'],
    demographics: {
      pmebsPct: 55,
      residentsPct: 20,
      touristsPct: 25,
      primaryPersona: ['PMEBs', '25-45 Yrs', 'Foodies & Nightlife'],
      keyInsight: 'Dual lunch and bustling dinner/nightlife crowd with outdoor seating permissions.'
    },
    footTraffic: {
      peakVolumePaxHr: 3100,
      peakTime: '7PM - 10PM',
      vsDistrictAvgPct: 8,
      dailyFootfall: 15420,
      footfallYoY: '+5% YoY',
      footfallTrend: 'up',
      sparklineData: [15, 18, 22, 26, 28, 30],
      hourlyDistribution: [
        { label: '8AM', percentage: 15 },
        { label: '12PM', percentage: 60 },
        { label: '4PM', percentage: 35 },
        { label: '7PM', percentage: 90, highlight: true },
        { label: '10PM', percentage: 80, highlight: true },
        { label: '2AM', percentage: 30 }
      ]
    },
    competition: {
      totalNearbyOutlets: 110,
      radius: '500m',
      barsPubsPct: 50,
      cafesPct: 25,
      fineDiningPct: 25,
      saturationSummary: 'Established dining enclave; requires distinctive branding to capture after-work crowds.'
    },
    transit: [
      { name: 'Tanjong Pagar MRT (EW15)', type: 'mrt', detail: '3 mins walk (220m)' },
      { name: 'Maxwell MRT (TE18)', type: 'mrt', detail: '5 mins walk (400m)' },
      { name: 'Coupon/URA Street Parking', type: 'parking', detail: 'Parallel lots along Craig & Duxton.' }
    ],
    pointsOfInterest: [
      { name: 'Duxton Hill Enclave', distance: '150m' },
      { name: 'Pinnacle@Duxton', distance: '300m' },
      { name: 'Guoco Tower', distance: '350m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 10.40,
      estMonthlyTotal: 12500,
      districtPercentileText: 'Lowest PSF in Strip',
      districtPercentileValue: 80,
      comparableLeases: [
        { property: '48 Craig Road (Ground)', sizeSqft: 1400, ratePsf: 12.80, term: '3 Years', status: 'Closed' },
        { property: '128 Tanjong Pagar Rd (Subject)', sizeSqft: 1200, ratePsf: 10.40, term: '2 Years', status: 'Active', isSubject: true },
        { property: '89 Tanjong Pagar Rd', sizeSqft: 1100, ratePsf: 11.50, term: '2+2 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2025', title: 'Street Beautification Scheme', description: 'Wider walkways and enhanced heritage street lighting.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Fully Fitted (10,000 CMH)',
      greaseTrapStatus: 'fully-fitted',
      electrical: '3-Phase 100A',
      liquorLicense: 'Eligible (Late Night 11:59PM)',
      alFresco: true,
      gasSupply: 'LPG Cylinders with URA clearance'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'B', title: 'Foot Traffic (Evening)', description: 'Strong dinner and nightlife crowds, modest early morning footfall.', score: 85 },
      { category: 'Cost Efficiency', grade: 'A', title: 'Cost Efficiency', description: 'Lowest PSF among comparable conservation shophouse lots.', score: 92 },
      { category: 'F&B Suitability', grade: 'A', title: 'F&B Suitability', description: 'Fully fitted grease trap and high exhaust rate, URA outdoor seating approval.', score: 91 }
    ]
  },
  {
    id: 'suntec-city',
    title: 'Suntec City Mall',
    unit: '#B1-123',
    address: '3 Temasek Blvd, #B1-123',
    district: 'Marina Centre (D01)',
    zone: 'Core Central Region',
    type: 'Mall',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnbJurlZq6A4jpMNwhwlzzCGn2Yh9bFGtoh7-HqVospmqOGmzV0nNutWQZ3bI-RMYW1en3f9BwK8j62UJzYtjU1SpiWjB08ChK5T1s_Q33aE8tTTflF-XLJayf_YicuRqNq1K5EeSGaXDtn5tT_yQ1zmAL27VWyiSDD1ShlxgDkOqTIHccoom75G-suDRdhiI3N-hZKYjDvPHx-00rOuUA6qN2GzCsv-EeL2YFh0RjZl70ei16Lx6r',
    imageAlt: 'Spacious modern mall interior with corner retail unit',
    monthlyRent: 22000,
    sizeSqft: 1850,
    psf: 11.89,
    rating: 9.5,
    overallScore: 94,
    letterGrade: 'A',
    districtComparison: 'Top 3% in district',
    districtTrend: 'up',
    isHot: true,
    minLeaseTerm: '3 Years',
    amenities: ['Family Demographics', 'MRT Connected', 'Convention Crowd', 'Mall'],
    demographics: {
      pmebsPct: 50,
      residentsPct: 20,
      touristsPct: 30,
      primaryPersona: ['Corporate Employees', 'Convention Delegates', 'Families'],
      keyInsight: 'Constant foot traffic 7 days a week, boosted by convention events and direct MRT linkages.'
    },
    footTraffic: {
      peakVolumePaxHr: 5400,
      peakTime: '12:30PM - 2PM',
      vsDistrictAvgPct: 28,
      dailyFootfall: 24500,
      footfallYoY: '+14% YoY',
      footfallTrend: 'up',
      sparklineData: [30, 35, 40, 48, 52, 60],
      hourlyDistribution: [
        { label: '8AM', percentage: 25 },
        { label: '12PM', percentage: 95, highlight: true },
        { label: '4PM', percentage: 60 },
        { label: '7PM', percentage: 90, highlight: true },
        { label: '10PM', percentage: 35 },
        { label: '2AM', percentage: 5 }
      ]
    },
    competition: {
      totalNearbyOutlets: 210,
      radius: '500m',
      barsPubsPct: 15,
      cafesPct: 45,
      fineDiningPct: 20,
      fastCasualPct: 20,
      saturationSummary: 'High density mall environment. Quick-service and casual dining chains thrive here.'
    },
    transit: [
      { name: 'Promenade MRT (CC4/DT15)', type: 'mrt', detail: 'Direct Underpass (1 min)' },
      { name: 'Esplanade MRT (CC3)', type: 'mrt', detail: 'Direct Underpass (3 mins)' },
      { name: 'Suntec Mega Carpark', type: 'parking', detail: '3,000+ sheltered parking spaces.' }
    ],
    pointsOfInterest: [
      { name: 'Suntec Singapore Convention Centre', distance: '50m' },
      { name: 'Fountain of Wealth', distance: '100m' },
      { name: 'Marina Square', distance: '250m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 11.89,
      estMonthlyTotal: 22000,
      districtPercentileText: 'Top 10% Traffic Velocity',
      districtPercentileValue: 90,
      comparableLeases: [
        { property: 'Suntec City #B1-110', sizeSqft: 1600, ratePsf: 13.20, term: '3 Years', status: 'Closed' },
        { property: 'Suntec City #B1-123 (Subject)', sizeSqft: 1850, ratePsf: 11.89, term: 'Proposed', status: 'Active', isSubject: true },
        { property: 'Marina Square #02-18', sizeSqft: 2000, ratePsf: 12.00, term: '3 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2025', title: 'Marina Bay Pedestrian Loop Extension', description: 'Seamless sheltered connection to Millenia Walk and Promenade.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Centralized Mall Exhaust (12,000 CMH)',
      greaseTrapStatus: 'fully-fitted',
      electrical: '3-Phase 150A',
      liquorLicense: 'Mall Approved (11:00PM)',
      alFresco: false,
      gasSupply: 'Central Town Gas Connected'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'A', title: 'Foot Traffic (Mega Mall)', description: 'Exceptional weekend family volume & steady convention crowd.', score: 98 },
      { category: 'Cost Efficiency', grade: 'A', title: 'Cost Efficiency', description: 'Strong revenue turnover potential offsets base rent.', score: 91 },
      { category: 'F&B Suitability', grade: 'A', title: 'F&B Infrastructure', description: 'State of the art centralized exhaust & gas supply infrastructure.', score: 96 }
    ]
  },
  {
    id: 'katong-v',
    title: 'Katong V Retail Space',
    unit: '#02-14',
    address: '30 East Coast Road, #02-14',
    district: 'Katong / Marine Parade (D15)',
    zone: 'Rest of Central Region',
    type: 'Suburban',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD6eRAQsOd2RILhenkGlyVMolY5F_QeDjQVlroE3PUHxzYszzjZlEsXOlSKFsRu1whTtT_0yYhNrJuGL6Tld9ePavv1jZaa3NgH2Yaz0LQ1rbhv_ta9eJbpv_cBlgnxUBDEaIMZEMjsQZVAP3BxHMUqBzUFjn2hSKP6fRYbJYNhQNLFAgOqrdlkImq9HMChL8Cq4sOTBCE_gznQEQePGhayCrvx05Mng87Jf8UDt_R2D4snz1qZWyAT',
    imageAlt: 'Suburban commercial unit with ample parking space',
    monthlyRent: 8500,
    sizeSqft: 1200,
    psf: 7.08,
    rating: 7.8,
    overallScore: 76,
    letterGrade: 'B',
    districtComparison: 'Average for area',
    districtTrend: 'flat',
    minLeaseTerm: '2 Years',
    amenities: ['High Parking Avail.', 'Suburban Family', 'Affordable Rent'],
    demographics: {
      pmebsPct: 35,
      residentsPct: 55,
      touristsPct: 10,
      primaryPersona: ['Local Residents', 'Expat Families', 'Weekend Cafe-goers'],
      keyInsight: 'Affluent East Coast residential demographic with steady weekend breakfast and brunch demand.'
    },
    footTraffic: {
      peakVolumePaxHr: 1850,
      peakTime: '11AM - 1PM / 6PM - 8PM',
      vsDistrictAvgPct: -2,
      dailyFootfall: 7800,
      footfallYoY: '+2% YoY',
      footfallTrend: 'flat',
      sparklineData: [10, 11, 11, 12, 12, 13],
      hourlyDistribution: [
        { label: '8AM', percentage: 30 },
        { label: '12PM', percentage: 70, highlight: true },
        { label: '4PM', percentage: 40 },
        { label: '7PM', percentage: 75, highlight: true },
        { label: '10PM', percentage: 20 },
        { label: '2AM', percentage: 0 }
      ]
    },
    competition: {
      totalNearbyOutlets: 65,
      radius: '500m',
      barsPubsPct: 15,
      cafesPct: 55,
      fineDiningPct: 30,
      saturationSummary: 'Saturated brunch cafe scene. Unique specialty bakery or family bistro recommended.'
    },
    transit: [
      { name: 'Marine Parade MRT (TE26)', type: 'mrt', detail: '6 mins walk (500m)' },
      { name: 'Opp Roxy Sq Bus Stop', type: 'bus', detail: 'Directly in front (1 min)' },
      { name: 'Katong V Basement Parking', type: 'parking', detail: 'High parking availability.' }
    ],
    pointsOfInterest: [
      { name: '112 Katong / i12', distance: '150m' },
      { name: 'Parkway Parade', distance: '600m' },
      { name: 'East Coast Park Beach', distance: '1.2km' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 7.08,
      estMonthlyTotal: 8500,
      districtPercentileText: 'Below Market Average PSF',
      districtPercentileValue: 60,
      comparableLeases: [
        { property: 'Katong V #02-08', sizeSqft: 1000, ratePsf: 7.50, term: '2 Years', status: 'Closed' },
        { property: 'Katong V #02-14 (Subject)', sizeSqft: 1200, ratePsf: 7.08, term: 'Proposed', status: 'Active', isSubject: true },
        { property: 'Roxy Square #01-12', sizeSqft: 900, ratePsf: 6.80, term: '2 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2025', title: 'Thomson-East Coast Line Full Capacity', description: 'Increased accessibility from northern Singapore directly to Katong.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Existing F&B Provision (5,000 CMH)',
      greaseTrapStatus: 'pre-provisioned',
      electrical: '3-Phase 63A',
      liquorLicense: 'Subject to approval',
      alFresco: false,
      gasSupply: 'Electric Only'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'B', title: 'Foot Traffic (Neighborhood)', description: 'Consistent residential traffic, heavily weighted towards weekends.', score: 75 },
      { category: 'Cost Efficiency', grade: 'A', title: 'Cost Efficiency', description: 'Very affordable $8.5k monthly overhead with lower financial risk.', score: 88 },
      { category: 'F&B Suitability', grade: 'B', title: 'F&B Suitability', description: 'Moderate exhaust capacity; ideal for light cooking, cafe or dessert.', score: 78 }
    ]
  },
  {
    id: '128-orchard-blvd',
    title: '128 Orchard Boulevard',
    unit: '#01-15',
    address: '128 Orchard Boulevard, #01-15',
    district: 'Orchard / Tanglin (D09)',
    zone: 'Core Central Region',
    type: 'Grade A',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCnZD-XwL3HFg9bVlyysIDtCgyGYNKlFUk0JCBz2ZOuRuRlyohzUzl7ZPW-3dc3GyBunatLJRHbedySw3HJ70YKRXE45z037zYpbgkHe9fz3IVppV7tBjAYQjFmQmMO757qHwBRTflTxLDYm6n0PlTAxVjsLeTBSSsNP2PxeOzrrC_UJV7Go6d1UMfHEg94vSRCME_JrpBb0xUcL2vgGCLKmzionTFRF2fRazvNIYQdRpiWhzA8fXI',
    imageAlt: '128 Orchard Boulevard luxury retail corner unit',
    monthlyRent: 15000,
    sizeSqft: 1200,
    psf: 12.50,
    rating: 9.1,
    overallScore: 88,
    letterGrade: 'A',
    districtComparison: 'Top 5% in district',
    districtTrend: 'up',
    isTopMatch: true,
    minLeaseTerm: '3 Years',
    amenities: ['High Footfall', 'Exhaust/Grease Trap', 'Top Match', 'Luxury Demographic'],
    demographics: {
      pmebsPct: 40,
      residentsPct: 25,
      touristsPct: 35,
      primaryPersona: ['Affluent Shoppers', 'High Net Worth Residents', 'Tourists'],
      keyInsight: 'High average ticket size. Prime positioning for specialty coffee, artisan bakeries, and upscale cocktail bistros.'
    },
    footTraffic: {
      peakVolumePaxHr: 3800,
      peakTime: '1PM - 4PM / 6PM - 9PM',
      vsDistrictAvgPct: 14,
      dailyFootfall: 17500,
      footfallYoY: '+9% YoY',
      footfallTrend: 'up',
      sparklineData: [24, 26, 30, 34, 38, 42],
      hourlyDistribution: [
        { label: '8AM', percentage: 15 },
        { label: '12PM', percentage: 80, highlight: true },
        { label: '4PM', percentage: 70 },
        { label: '7PM', percentage: 85, highlight: true },
        { label: '10PM', percentage: 45 },
        { label: '2AM', percentage: 10 }
      ]
    },
    competition: {
      totalNearbyOutlets: 130,
      radius: '500m',
      barsPubsPct: 20,
      cafesPct: 45,
      fineDiningPct: 35,
      saturationSummary: 'High luxury density. Premium aesthetic fit-out required to compete effectively.'
    },
    transit: [
      { name: 'Orchard Boulevard MRT (TE13)', type: 'mrt', detail: '2 mins walk (180m)' },
      { name: 'Orchard MRT (NS22/TE14)', type: 'mrt', detail: '7 mins walk (600m)' },
      { name: 'Valet & Covered Carpark', type: 'parking', detail: 'Dedicated valet counter available.' }
    ],
    pointsOfInterest: [
      { name: 'Four Seasons Hotel', distance: '150m' },
      { name: 'ION Orchard', distance: '550m' },
      { name: 'Camden Medical Centre', distance: '250m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 12.50,
      estMonthlyTotal: 15000,
      districtPercentileText: 'Top 15% District Rentability',
      districtPercentileValue: 88,
      comparableLeases: [
        { property: '128 Orchard Blvd #01-10', sizeSqft: 1100, ratePsf: 13.00, term: '3 Years', status: 'Closed' },
        { property: '128 Orchard Blvd #01-15 (Subject)', sizeSqft: 1200, ratePsf: 12.50, term: 'Proposed', status: 'Active', isSubject: true },
        { property: 'Wheelock Place #01-04', sizeSqft: 1400, ratePsf: 16.50, term: '3 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2025', title: 'Orchard Boulevard Green Corridor', description: 'Enhanced landscaping connecting Tanglin Mall to Orchard.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Pre-approved grease trap & high-capacity exhaust',
      greaseTrapStatus: 'fully-fitted',
      electrical: '3-Phase 100A',
      liquorLicense: 'Eligible',
      alFresco: true,
      gasSupply: 'Town Gas'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'A', title: 'Foot Traffic (High)', description: 'Exceptional daytime pedestrian volume due to proximity to MRT interchange.', score: 91 },
      { category: 'Cost Efficiency', grade: 'B', title: 'Cost Efficiency', description: 'Slightly above market average PSF, but justified by frontage visibility.', score: 83 },
      { category: 'F&B Suitability', grade: 'A', title: 'F&B Suitability', description: 'Pre-approved grease trap and high-capacity exhaust ducting installed.', score: 93 }
    ]
  },
  {
    id: '45-keong-saik',
    title: '45 Keong Saik Road',
    unit: 'Conservation Ground Flr',
    address: '45 Keong Saik Road',
    district: 'Chinatown / Outram (D02)',
    zone: 'Core Central Region',
    type: 'Conservation',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXq7i-IPZ0ZAEPWMq-JqUQwtoBip7IKyf7V750jW25Fld589ZCWpRUad4UyWj0nH0ENYm7K60_HYAQjPnV-myK78TOwkjIXvZDpMtyJZTkuLglwX6V35zdeG9f7GCSIUiXTSdtvHfywWQH_FbQAyLl-YfLP07IA7yb-niVxEC6q7U_152tPo0EL4Qnp0VZchGGPaq6XSO9Q4jocaPjJ8UkdBXPxbYAayqFZ5e8T_sitWfNfzdBGU6o',
    imageAlt: 'Ground floor commercial shophouse facade in Keong Saik historic district',
    monthlyRent: 22000,
    sizeSqft: 1800,
    psf: 12.22,
    rating: 8.4,
    overallScore: 74,
    letterGrade: 'B',
    districtComparison: 'Average for area',
    districtTrend: 'flat',
    minLeaseTerm: '3 Years',
    amenities: ['Conservation', 'Nightlife Destination', 'Fully Fitted Bar/Kitchen'],
    demographics: {
      pmebsPct: 60,
      residentsPct: 15,
      touristsPct: 25,
      primaryPersona: ['Evening Diners', 'Bar Enthusiasts', 'Creative Professionals'],
      keyInsight: 'Strong dinner and late evening crowd. Daytime traffic is relatively muted compared to lunch belts.'
    },
    footTraffic: {
      peakVolumePaxHr: 2600,
      peakTime: '7:30PM - 11PM',
      vsDistrictAvgPct: 2,
      dailyFootfall: 11200,
      footfallYoY: '0% YoY',
      footfallTrend: 'flat',
      sparklineData: [16, 17, 17, 18, 18, 19],
      hourlyDistribution: [
        { label: '8AM', percentage: 10 },
        { label: '12PM', percentage: 40 },
        { label: '4PM', percentage: 25 },
        { label: '7PM', percentage: 95, highlight: true },
        { label: '10PM', percentage: 90, highlight: true },
        { label: '2AM', percentage: 35 }
      ]
    },
    competition: {
      totalNearbyOutlets: 85,
      radius: '500m',
      barsPubsPct: 55,
      cafesPct: 15,
      fineDiningPct: 30,
      saturationSummary: 'Keong Saik is a high-profile culinary destination. High barrier to entry and customer discernment.'
    },
    transit: [
      { name: 'Outram Park MRT (EW16/NE3/TE17)', type: 'mrt', detail: '4 mins walk (350m)' },
      { name: 'Maxwell MRT (TE18)', type: 'mrt', detail: '5 mins walk (400m)' },
      { name: 'Public Street Parking', type: 'parking', detail: 'Very busy during evening peak.' }
    ],
    pointsOfInterest: [
      { name: 'Potato Head Folk', distance: '50m' },
      { name: 'The Guild', distance: '80m' },
      { name: 'Chinatown Complex', distance: '450m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 12.22,
      estMonthlyTotal: 22000,
      districtPercentileText: 'Standard Heritage Rate',
      districtPercentileValue: 70,
      comparableLeases: [
        { property: '33 Keong Saik Rd', sizeSqft: 1700, ratePsf: 12.50, term: '3 Years', status: 'Closed' },
        { property: '45 Keong Saik Rd (Subject)', sizeSqft: 1800, ratePsf: 12.22, term: 'Proposed', status: 'Active', isSubject: true },
        { property: '19 Teck Lim Rd', sizeSqft: 1500, ratePsf: 13.00, term: '3 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2026', title: 'Heritage Trail Expansion', description: 'Tourist wayfinding improvements and evening street lighting upgrade.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Fully fitted kitchen and bar setup',
      greaseTrapStatus: 'fully-fitted',
      electrical: '3-Phase 100A',
      liquorLicense: 'Class 1A Active',
      alFresco: false,
      gasSupply: 'Town Gas'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'B', title: 'Foot Traffic (Evening)', description: 'Strong dinner/nightlife crowd, but limited daytime corporate traffic.', score: 76 },
      { category: 'Cost Efficiency', grade: 'C', title: 'Cost Efficiency', description: 'High rent burden relative to usable floor space due to conservation status.', score: 68 },
      { category: 'F&B Suitability', grade: 'A', title: 'F&B Suitability', description: 'Fully fitted kitchen and bar setup from previous premium tenant.', score: 92 }
    ]
  },
  {
    id: 'vivocity-b2',
    title: 'VivoCity B2',
    unit: '#B2-34',
    address: '1 HarbourFront Walk, #B2-34',
    district: 'HarbourFront (D04)',
    zone: 'Rest of Central Region',
    type: 'Mall',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmmduk5HiymHYZpSBFLXV9o8sMr7iOPwiAj7UqKJc7xF3KrD4zSD4UQbViu1w1XCPkkzfM8APBrCRf55TSL40EFxIaRgr7JnKn2lJYUnhaLeV2D9Mgic-sCwUy85xLEgX20HBwL9CcYhQVTehgMiyb9z6du2Eas6JXZ2ET9HBN5gW91VIPoqT0QmBk1nfd_IWC5XUfBeUiRpF4VoruZ5M1K02yyu1-YBa5mVpNTegsT02uHOaoOVpz',
    imageAlt: 'VivoCity basement retail unit with wide glass concourse',
    monthlyRent: 18000,
    sizeSqft: 800,
    psf: 22.50,
    rating: 7.5,
    overallScore: 65,
    letterGrade: 'C',
    districtComparison: 'Bottom 20% in district',
    districtTrend: 'down',
    minLeaseTerm: '3 Years',
    amenities: ['Mall High Density', 'MRT Interchange', 'Heavy Footfall'],
    demographics: {
      pmebsPct: 30,
      residentsPct: 35,
      touristsPct: 35,
      primaryPersona: ['Sentosa Tourists', 'Suburban Families', 'Weekend Shoppers'],
      keyInsight: 'Massive footfall volume, but high percentage turnover GTO rent structure requires extremely fast transaction throughput.'
    },
    footTraffic: {
      peakVolumePaxHr: 6200,
      peakTime: '1PM - 3PM / 6PM - 8PM',
      vsDistrictAvgPct: 35,
      dailyFootfall: 29000,
      footfallYoY: '-2% YoY',
      footfallTrend: 'down',
      sparklineData: [45, 44, 42, 41, 40, 39],
      hourlyDistribution: [
        { label: '8AM', percentage: 20 },
        { label: '12PM', percentage: 90, highlight: true },
        { label: '4PM', percentage: 75 },
        { label: '7PM', percentage: 95, highlight: true },
        { label: '10PM', percentage: 40 },
        { label: '2AM', percentage: 0 }
      ]
    },
    competition: {
      totalNearbyOutlets: 180,
      radius: '500m',
      barsPubsPct: 5,
      cafesPct: 60,
      fineDiningPct: 10,
      fastCasualPct: 25,
      saturationSummary: 'Extremely saturated dessert and beverage category. Cannibalization risk is high.'
    },
    transit: [
      { name: 'HarbourFront MRT (NE1/CC29)', type: 'mrt', detail: 'Direct Basement Link (0 min)' },
      { name: 'HarbourFront Bus Interchange', type: 'bus', detail: '2 mins walk (100m)' },
      { name: 'VivoCity Mega Carpark', type: 'parking', detail: '2,000+ lots.' }
    ],
    pointsOfInterest: [
      { name: 'Sentosa Express Monorail', distance: 'Direct in mall' },
      { name: 'Singapore Cruise Centre', distance: '150m' },
      { name: 'HarbourFront Centre', distance: '200m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 22.50,
      estMonthlyTotal: 18000,
      districtPercentileText: 'Premium GTO Structure',
      districtPercentileValue: 40,
      comparableLeases: [
        { property: 'VivoCity #B2-20', sizeSqft: 750, ratePsf: 23.00, term: '3 Years', status: 'Closed' },
        { property: 'VivoCity #B2-34 (Subject)', sizeSqft: 800, ratePsf: 22.50, term: 'Proposed', status: 'Active', isSubject: true },
        { property: 'HarbourFront Centre #01-10', sizeSqft: 950, ratePsf: 14.00, term: '3 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2026', title: 'Greater Southern Waterfront Phase 1', description: 'Long-term residential transformation of surrounding port lands.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Centralized Mall Exhaust',
      greaseTrapStatus: 'fully-fitted',
      electrical: '3-Phase 60A',
      liquorLicense: 'Mall Restriction 10:00PM',
      alFresco: false,
      gasSupply: 'Central Mall Gas'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'A', title: 'Foot Traffic (Weekend)', description: 'Massive weekend family demographic directly from MRT linkway.', score: 94 },
      { category: 'Cost Efficiency', grade: 'C', title: 'Cost Efficiency', description: 'Extremely high base rent plus percentage GTO structure impacts margins.', score: 55 },
      { category: 'Competitive Density', grade: 'C', title: 'Competitive Density', description: 'Oversaturated category (Bubble Tea/Dessert) in immediate vicinity.', score: 58 }
    ]
  },
  {
    id: '45-haji-lane',
    title: '45 Haji Lane',
    unit: 'Ground Flr',
    address: '45 Haji Lane',
    district: 'Bugis / Kampong Glam (D07)',
    zone: 'Rest of Central Region',
    type: 'Shophouse',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArdCyv7XB-e-UFrvZXdvJrt9uQZQumuJD2FsxH6BFXScOVKst4k5xWmZ7V4xA-HU-TR4I0kc7OWcp0rR_p03bawYxWY4c6J-P1kt8BQq4wk-WVUG2cddPNlH8zmxZAvuj5lPiwjzmvC_hHQY6lcd4H0N5K5LQ4p_0i39j2A0Oou-_iTpGpboNPPSC32vmKMJWlal1uTu9g1hx9x540-ZDY1a4kndTWw1N87rt28np-bkzRSNE_Q2nW',
    imageAlt: 'Character-filled shophouse unit in Bugis Haji Lane',
    monthlyRent: 9800,
    sizeSqft: 875,
    psf: 11.20,
    rating: 8.5,
    overallScore: 81,
    letterGrade: 'B',
    districtComparison: 'Top 20% in district',
    districtTrend: 'flat',
    minLeaseTerm: '3 Years',
    amenities: ['Tourist Hotspot', 'Instagrammable', 'Boutique Shophouse'],
    demographics: {
      pmebsPct: 30,
      residentsPct: 20,
      touristsPct: 50,
      primaryPersona: ['Tourists', 'Students', 'Gen Z Cafe Crawlers'],
      keyInsight: 'High viral social media exposure. Great for grab-and-go specialty beverages, artisan pastries, or aesthetic desserts.'
    },
    footTraffic: {
      peakVolumePaxHr: 2200,
      peakTime: '2PM - 6PM / 8PM - 10PM',
      vsDistrictAvgPct: 5,
      dailyFootfall: 8200,
      footfallYoY: '0% YoY',
      footfallTrend: 'flat',
      sparklineData: [12, 12, 13, 13, 14, 14],
      hourlyDistribution: [
        { label: '8AM', percentage: 5 },
        { label: '12PM', percentage: 45 },
        { label: '4PM', percentage: 85, highlight: true },
        { label: '7PM', percentage: 80, highlight: true },
        { label: '10PM', percentage: 65 },
        { label: '2AM', percentage: 20 }
      ]
    },
    competition: {
      totalNearbyOutlets: 95,
      radius: '500m',
      barsPubsPct: 30,
      cafesPct: 50,
      fineDiningPct: 20,
      saturationSummary: 'Bustling tourist footfall with intense specialty beverage competition.'
    },
    transit: [
      { name: 'Bugis MRT (EW12/DT14)', type: 'mrt', detail: '5 mins walk (400m)' },
      { name: 'Jalan Besar MRT (DT22)', type: 'mrt', detail: '7 mins walk (550m)' },
      { name: 'Golden Landmark Carpark', type: 'parking', detail: '3 mins walk.' }
    ],
    pointsOfInterest: [
      { name: 'Sultan Mosque', distance: '120m' },
      { name: 'Arab Street Textiles', distance: '80m' },
      { name: 'Bugis Junction', distance: '450m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 11.20,
      estMonthlyTotal: 9800,
      districtPercentileText: 'Competitive Shophouse PSF',
      districtPercentileValue: 75,
      comparableLeases: [
        { property: '32 Haji Lane', sizeSqft: 850, ratePsf: 11.80, term: '3 Years', status: 'Closed' },
        { property: '45 Haji Lane (Subject)', sizeSqft: 875, ratePsf: 11.20, term: 'Proposed', status: 'Active', isSubject: true },
        { property: '60 Arab Street', sizeSqft: 920, ratePsf: 12.00, term: '2 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2025', title: 'Kampong Glam Cultural Revitalization', description: 'New pedestrianized lanes and heritage signage.' }
    ],
    provisions: {
      greaseTrapExhaust: 'None (Requires MCST / URA Approval)',
      greaseTrapStatus: 'none',
      electrical: 'Single Phase 60A',
      liquorLicense: 'Pending URA clearance',
      alFresco: false,
      gasSupply: 'Electric Only'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'B', title: 'Foot Traffic (Tourists)', description: 'Consistent weekend and international tourist footfall.', score: 82 },
      { category: 'Cost Efficiency', grade: 'B', title: 'Cost Efficiency', description: 'Under $10k monthly rent makes it an accessible initial outlet.', score: 84 },
      { category: 'F&B Suitability', grade: 'C', title: 'Provisions Limit', description: 'Requires structural upgrade for heavy cooking; best for dessert/beverage.', score: 62 }
    ]
  },
  {
    id: 'orchard-central',
    title: 'Orchard Central #02-14',
    unit: '#02-14',
    address: '181 Orchard Road, #02-14',
    district: 'Orchard / Somerset (D09)',
    zone: 'Core Central Region',
    type: 'Mall',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSM4eJq61Yk9QU9UdXVFlLAPmUi_t4Fm-VU_YwDUJQvSv7sYWUxVHlHmzxxLT3oF_AhohnxLKtCSAhDRO8m1qbKSjMig669eaNgXR53mD4JKIgr0aTnbAkLZsk0jLfPBnMl8j9Ijt5pyQNckP3LaSRTn6GzV-r6L6X2dfgZl_NleZ5u5Fm36vWqBtoRvTk49yMVDTjULiFSfIknTEmXk_oQp5qOdVmdagx2lbcl8IWhQYUoycM-tIr',
    imageAlt: 'Sleek modern mall retail unit interior ready for fit out',
    monthlyRent: 18000,
    sizeSqft: 1500,
    psf: 15.00,
    rating: 8.8,
    overallScore: 82,
    letterGrade: 'B',
    districtComparison: 'Top 10% in district',
    districtTrend: 'down',
    minLeaseTerm: '3 Years',
    amenities: ['Prime Orchard Road', 'MRT Link', 'High Ceiling', 'F&B Pre-provisioned'],
    demographics: {
      pmebsPct: 35,
      residentsPct: 25,
      touristsPct: 40,
      primaryPersona: ['Shoppers', 'Families', 'Youth & Tourists'],
      keyInsight: 'Massive shopping footfall in the heart of Somerset retail belt with high visibility escalators.'
    },
    footTraffic: {
      peakVolumePaxHr: 4800,
      peakTime: '1PM - 4PM / 6PM - 9PM',
      vsDistrictAvgPct: 15,
      dailyFootfall: 22100,
      footfallYoY: '-2% YoY',
      footfallTrend: 'down',
      sparklineData: [32, 31, 30, 29, 28, 28],
      hourlyDistribution: [
        { label: '8AM', percentage: 10 },
        { label: '12PM', percentage: 75 },
        { label: '4PM', percentage: 80, highlight: true },
        { label: '7PM', percentage: 90, highlight: true },
        { label: '10PM', percentage: 50 },
        { label: '2AM', percentage: 0 }
      ]
    },
    competition: {
      totalNearbyOutlets: 240,
      radius: '500m',
      barsPubsPct: 15,
      cafesPct: 40,
      fineDiningPct: 25,
      fastCasualPct: 20,
      saturationSummary: 'Hyper-competitive mall cluster (313 Somerset, Orchard Gateway, Orchard Central).'
    },
    transit: [
      { name: 'Somerset MRT (NS23)', type: 'mrt', detail: 'Direct Underpass (1 min)' },
      { name: 'Dhoby Ghaut MRT (NS24/NE6/CC1)', type: 'mrt', detail: '6 mins walk (500m)' },
      { name: 'Orchard Central Carpark', type: 'parking', detail: 'Direct lift lobby access.' }
    ],
    pointsOfInterest: [
      { name: 'Don Don Donki Flagship', distance: 'Inside Mall' },
      { name: '313@Somerset', distance: 'Direct Link' },
      { name: 'Cineleisure', distance: '120m' }
    ],
    leaseAnalysis: {
      estLeaseValuePsf: 15.00,
      estMonthlyTotal: 18000,
      districtPercentileText: 'Somerset Retail Benchmark',
      districtPercentileValue: 70,
      comparableLeases: [
        { property: 'Orchard Central #02-08', sizeSqft: 1400, ratePsf: 16.00, term: '3 Years', status: 'Closed' },
        { property: 'Orchard Central #02-14 (Subject)', sizeSqft: 1500, ratePsf: 15.00, term: 'Proposed', status: 'Active', isSubject: true },
        { property: '313@Somerset #02-10', sizeSqft: 1300, ratePsf: 17.50, term: '3 Years', status: 'Closed' }
      ]
    },
    futureDevelopments: [
      { timeline: '2026', title: 'Orchard Road Youth & Arts Precinct', description: 'Redevelopment of Somerset youth park into event hub.' }
    ],
    provisions: {
      greaseTrapExhaust: 'Pre-provisioned exhaust shaft & grease interceptor',
      greaseTrapStatus: 'pre-provisioned',
      electrical: '3-Phase 150A',
      liquorLicense: 'Mall Approved (11:00PM)',
      alFresco: false,
      gasSupply: 'Town Gas'
    },
    categoryBreakdown: [
      { category: 'Foot Traffic', grade: 'A', title: 'Foot Traffic (High Concourse)', description: 'Direct escalator landing visibility in prominent shopping mall.', score: 92 },
      { category: 'Cost Efficiency', grade: 'C', title: 'Cost PSF Impact', description: '$15.00 PSF requires high volume sales throughput.', score: 65 },
      { category: 'F&B Suitability', grade: 'A', title: 'Heavy Power & Exhaust', description: '3-Phase 150A with town gas and pre-provisioned grease trap.', score: 90 }
    ]
  }
];

export const INITIAL_COMPARE_IDS = ['tanjong-pagar-shophouse', '45-haji-lane', 'orchard-central'];
