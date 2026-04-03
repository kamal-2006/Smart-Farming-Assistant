import { db } from './db';

// Initialize mock data for offline functionality
export const initializeMockData = async () => {
  // Check if data already exists
  const weatherCount = await db.weather.count();
  if (weatherCount > 0) return; // Already initialized

  // Add weather data
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    await db.weather.add({
      date: date.toISOString().split('T')[0],
      temperature: 28 + Math.random() * 8,
      humidity: 60 + Math.random() * 20,
      rainfall: Math.random() * 100,
      windSpeed: 10 + Math.random() * 15,
      suggestion: i === 0 ? 'Ideal day for irrigation' : i === 2 ? 'Heavy rain expected, postpone spraying' : 'Good conditions for field work',
      timestamp: Date.now()
    });
  }

  // Add crop prices
  const crops = [
    { name: 'Rice', basePrice: 2200, trend: 'up' as const },
    { name: 'Wheat', basePrice: 2100, trend: 'down' as const },
    { name: 'Cotton', basePrice: 6800, trend: 'up' as const },
    { name: 'Sugarcane', basePrice: 2800, trend: 'stable' as const },
    { name: 'Tomato', basePrice: 25, trend: 'up' as const },
    { name: 'Onion', basePrice: 30, trend: 'down' as const },
    { name: 'Potato', basePrice: 18, trend: 'stable' as const },
    { name: 'Chili', basePrice: 85, trend: 'up' as const },
  ];

  for (const crop of crops) {
    const priceHistory = Array.from({ length: 30 }, (_, i) => 
      crop.basePrice + (Math.random() - 0.5) * crop.basePrice * 0.1
    );
    
    await db.cropPrices.add({
      crop: crop.name,
      price: crop.basePrice,
      unit: crop.name === 'Tomato' || crop.name === 'Onion' || crop.name === 'Potato' || crop.name === 'Chili' ? '₹/kg' : '₹/quintal',
      trend: crop.trend,
      changePercent: (Math.random() - 0.5) * 10,
      region: 'Maharashtra',
      priceHistory,
      bestTimeToSell: crop.trend === 'up' && Math.random() > 0.5,
      timestamp: Date.now()
    });
  }

  // Add sample disease records
  await db.diseases.add({
    imageSrc: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400',
    diseaseName: 'Late Blight',
    confidence: 92,
    treatment: [
      'Remove and destroy infected leaves',
      'Apply copper-based fungicide',
      'Ensure proper air circulation',
      'Reduce overhead irrigation'
    ],
    preventiveMeasures: [
      'Use disease-resistant varieties',
      'Maintain proper spacing between plants',
      'Apply preventive fungicide sprays',
      'Monitor weather conditions regularly'
    ],
    timestamp: Date.now() - 86400000
  });

  // Add alerts
  const alerts = [
    {
      type: 'pest' as const,
      severity: 'high' as const,
      title: 'Fall Armyworm Alert',
      description: 'High infestation reported in nearby farms. Take immediate preventive measures.',
      location: '5 km radius',
      timestamp: Date.now() - 3600000,
      read: false
    },
    {
      type: 'weather' as const,
      severity: 'medium' as const,
      title: 'Heavy Rainfall Expected',
      description: 'Rainfall of 50-75mm expected in next 48 hours. Prepare drainage systems.',
      location: 'Your region',
      timestamp: Date.now() - 7200000,
      read: false
    },
    {
      type: 'community' as const,
      severity: 'low' as const,
      title: 'Farmer Meeting Scheduled',
      description: 'Community meeting about new irrigation techniques on Saturday 10 AM.',
      location: 'Village Center',
      timestamp: Date.now() - 86400000,
      read: true
    }
  ];

  for (const alert of alerts) {
    await db.alerts.add(alert);
  }

  // Add crop timeline
  await db.cropTimeline.add({
    cropName: 'Rice',
    stage: 'Vegetative Growth',
    progress: 45,
    startDate: '2026-02-15',
    expectedHarvestDate: '2026-06-20',
    photos: [
      'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400',
      'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400'
    ],
    notes: ['Applied fertilizer', 'Good growth observed']
  });

  // Add journal entries
  await db.journal.add({
    date: '2026-04-02',
    title: 'Field Preparation Complete',
    content: 'Completed plowing and leveling. Soil condition is excellent after recent rains.',
    photos: ['https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400'],
    voiceNotes: [],
    timestamp: Date.now() - 86400000
  });

  await db.journal.add({
    date: '2026-04-01',
    title: 'Pesticide Application',
    content: 'Applied organic pesticide in the morning. Weather conditions were ideal.',
    photos: [],
    voiceNotes: [],
    timestamp: Date.now() - 172800000
  });

  // Add farmer profile
  await db.profile.add({
    name: 'Ramesh Kumar',
    soilType: 'Loamy',
    farmSize: 5.5,
    crops: ['Rice', 'Wheat', 'Cotton'],
    location: 'Maharashtra, India',
    preferences: {
      language: 'en',
      notifications: true,
      darkMode: false
    }
  });
};

// Disease database for AI scanner
export const diseaseDatabase = [
  {
    name: 'Late Blight',
    confidence: 88 + Math.random() * 10,
    treatment: [
      'Remove and destroy infected plant parts immediately',
      'Apply copper-based fungicide (2-3 grams per liter)',
      'Spray Mancozeb 75% WP @ 2.5g/liter at 7-day intervals',
      'Ensure proper air circulation around plants'
    ],
    preventiveMeasures: [
      'Use certified disease-free seeds',
      'Maintain proper plant spacing (60cm x 30cm)',
      'Avoid overhead irrigation during humid weather',
      'Apply preventive fungicide sprays every 10 days'
    ]
  },
  {
    name: 'Powdery Mildew',
    confidence: 85 + Math.random() * 10,
    treatment: [
      'Spray sulfur-based fungicide at first sign',
      'Apply neem oil solution (5ml per liter)',
      'Remove heavily infected leaves',
      'Improve air circulation by pruning'
    ],
    preventiveMeasures: [
      'Plant resistant varieties',
      'Avoid excessive nitrogen fertilization',
      'Water plants at base, not from overhead',
      'Maintain proper spacing between plants'
    ]
  },
  {
    name: 'Bacterial Leaf Spot',
    confidence: 90 + Math.random() * 8,
    treatment: [
      'Apply copper-based bactericide',
      'Remove and burn infected leaves',
      'Avoid working in wet fields',
      'Use copper hydroxide spray'
    ],
    preventiveMeasures: [
      'Use pathogen-free seeds',
      'Practice crop rotation',
      'Avoid overhead irrigation',
      'Sanitize farm equipment regularly'
    ]
  },
  {
    name: 'Leaf Rust',
    confidence: 87 + Math.random() * 10,
    treatment: [
      'Apply systemic fungicide like Propiconazole',
      'Spray Mancozeb at 7-10 day intervals',
      'Remove alternate host plants nearby',
      'Ensure adequate potassium nutrition'
    ],
    preventiveMeasures: [
      'Plant rust-resistant varieties',
      'Monitor fields regularly during humid weather',
      'Maintain balanced fertilization',
      'Destroy crop residues after harvest'
    ]
  }
];

// Market insights
export const marketInsights = {
  bestTimeToSell: [
    { crop: 'Rice', reason: 'Prices expected to rise 8-10% next week due to increased demand' },
    { crop: 'Cotton', reason: 'Export orders increasing, good time to sell in next 3-5 days' },
    { crop: 'Chili', reason: 'Festival season approaching, prices likely to peak soon' }
  ],
  regionalComparison: [
    { region: 'Maharashtra', avgPrice: 2200, trend: 'up' },
    { region: 'Punjab', avgPrice: 2350, trend: 'up' },
    { region: 'Karnataka', avgPrice: 2100, trend: 'stable' },
    { region: 'Tamil Nadu', avgPrice: 2280, trend: 'down' }
  ]
};
