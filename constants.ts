import { PackageCategory, TravelPackage, AnalyticsData, Accommodation } from './types';

// Official Brand Asset
// High-fidelity geometric Jackal head vector to match the provided branding.
export const BRAND_LOGO = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj4KICA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLDUxMikgc2NhbGUoMC4xLC0wLjEpIiBmaWxsPSIjMUMxQzFDIiBzdHJva2U9Im5vbmUiPgogICAgPHBhdGggZD0iTTI1NjAgNDk1MCBsMCAtMTcwIDQ5NSAtNDgwIDQ5NSAtNDgwIDI2MyA0NTcgYzE0NCAyNTIgMjY1IDQ1OCAyNjcgNDU4IDMgMCAzNSAtNzAgNzAgLTE1NSBsNjUgLTE1NSAtMjE1IC01NzIgLTIxNSAtNTcyIDg4IC0xOTggODcgLTE5NyAxNjAgMjc1IGMxNjIgMjc5IDE2MiAyNzkgMzA1IDU2NSBsMTM1IDI3MCAwIC0xNzAgMCAtMTcwIC0yMzAgLTgyNSAtMjMwIC04MjUgLTQ4MCA5NjAgLTQ4MCA5NjAgLTgwIC0xNjAgLTgwIC0xNjAgLTI1MCA1MDAgLTI1MCA1MDAgLTkwIC0xODAgLTkwIC0xODAgLTEyMCAyMTAgLTEyMCAyMTAgLTQ1IC0xMDUgLTQ1IC0xMDUgLTM1MCA3MDAgLTM1MCA3MDAgLTU1IC0xMTAgLTU1IC0xMTAgLTEzNSAyNzAgLTEzNSAyNzAgLTMwNSA1NjUgYy0xNjggMjkxIC0zMDUgNTMzIC0zMDUgNTM4IDAgNSAzNiA1IDgwIDAgNDQgLTUgMTU0IC0xOTYgMjQ1IC00MjUgbDE2NSAtNDE1IDg4IDE5NyA4OCAxOTggLTIxNSA1NzIgLTIxNSA1NzIgNjUgMTU1IGM2NSA4NSA2NSAxNTUgNzAgMTU1IDIgMCAxMjMgLTIwNiAyNjcgLTQ1OCBsMjYzIC00NTcgNDk1IDQ4MCA0OTUgNDgwIDAgMTcwIDAgMTcwIDI1NjAgNDk1MCB6Ii8+CiAgICA8cGF0aCBkPSJNMjU2MCAxOTk1IGwwIC02NTUgMjY4IDM0MiBjMTQ3IDE4OSAyNzAgMzQ4IDI3MiAzNTUgMyA2IC01NiA4IC0xMzAgMyBsLTEzNSAtMTAgLTkzIDg4IGMtNTEgNDggLTkzIDgwIC05MyA3MCAwIC0xMCAtODUgLTk4IC0xODkgLTE5MyB6IiBmaWxsPSIjQzVBMDU5Ii8+CiAgPC9nPgo8L3N2Zz4=";

// Real-world inspired inventory for Jackal Wild Adventures
export const MOCK_PACKAGES: TravelPackage[] = [
  {
    id: 'jwa_001',
    title: 'Bwindi Impenetrable Forest Trek',
    provider: 'JackalAdventures',
    description: 'Immerse yourself in the dense, mist-covered hills of Bwindi. This exclusive expedition offers an intimate encounter with the majestic Mountain Gorillas in their natural habitat.',
    price: 1800,
    currency: 'USD',
    duration: 3,
    location: 'Uganda',
    category: PackageCategory.ADVENTURE,
    rating: 5.0,
    reviews: 84,
    imageUrl: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=2070&auto=format&fit=crop', // Gorilla Main
    gallery: [
      'https://images.unsplash.com/photo-1528659560413-5095a557d079?q=80&w=800&auto=format&fit=crop', // Misty Forest
      'https://images.unsplash.com/photo-1544211100-34a8aaf68962?q=80&w=800&auto=format&fit=crop', // Silverback Side Profile
      'https://images.unsplash.com/photo-1582236873551-3837905ee715?q=80&w=800&auto=format&fit=crop'  // Trekking Path
    ],
    inclusions: ['Gorilla Permits Included', 'Luxury Forest Lodge', 'Private 4x4 Transport', 'Expert Guide'],
    isFeatured: true,
    margin: 0.20
  },
  {
    id: 'jwa_002',
    title: 'The Great Migration Safari',
    provider: 'JackalAdventures',
    description: 'Witness nature’s greatest spectacle in the Maasai Mara. Experience luxury tented camps and sunrise hot air balloon rides over the endless savannah.',
    price: 2450,
    currency: 'USD',
    duration: 7,
    location: 'Kenya',
    category: PackageCategory.SAFARI,
    rating: 4.8,
    reviews: 156,
    imageUrl: 'https://images.unsplash.com/photo-1526487693959-1c94294b0d3d?q=80&w=2070&auto=format&fit=crop', // Wildebeest Migration
    gallery: [
      'https://images.unsplash.com/photo-1517330357046-3ab5a5dd42a1?q=80&w=800&auto=format&fit=crop', // Wildebeest Herd
      'https://images.unsplash.com/photo-1507608869274-2c3301a0e624?q=80&w=800&auto=format&fit=crop', // Hot Air Balloon
      'https://images.unsplash.com/photo-1515533171804-5da663806a6c?q=80&w=800&auto=format&fit=crop'  // Male Lion
    ],
    inclusions: ['Maasai Mara Game Drives', 'Hot Air Balloon Ride', 'Amboseli Views', 'Cultural Visit'],
    isFeatured: true,
    margin: 0.25
  },
  {
    id: 'jwa_003',
    title: 'Serengeti & Crater Highlands',
    provider: 'JackalAdventures',
    description: 'A premium journey through Tanzania’s northern circuit. From the endless plains of the Serengeti to the wildlife haven of the Ngorongoro Crater.',
    price: 2900,
    currency: 'USD',
    duration: 5,
    location: 'Tanzania',
    category: PackageCategory.SAFARI,
    rating: 4.9,
    reviews: 92,
    imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop', // Elephants/Savannah Main
    gallery: [
      'https://images.unsplash.com/photo-1520935547434-2e21b44d7150?q=80&w=800&auto=format&fit=crop', // Zebra
      'https://images.unsplash.com/photo-1627918562301-4470d069b247?q=80&w=800&auto=format&fit=crop', // Crater Landscape
      'https://images.unsplash.com/photo-1551009175-8a68da93d5f9?q=80&w=800&auto=format&fit=crop'  // Giraffe Sunset
    ],
    inclusions: ['Serengeti Game Drives', 'Ngorongoro Crater Tour', '5-Star Tented Camps', 'All Park Fees'],
    isFeatured: true,
    margin: 0.22
  },
  {
    id: 'jwa_004',
    title: 'Pearls of Uganda',
    provider: 'JackalAdventures',
    description: 'A comprehensive tour combining the primate capital of the world, Kibale Forest, with the savannahs of Queen Elizabeth National Park.',
    price: 4200,
    currency: 'USD',
    duration: 10,
    location: 'Uganda',
    category: PackageCategory.ADVENTURE,
    rating: 4.9,
    reviews: 45,
    imageUrl: 'https://images.unsplash.com/photo-1627389955773-61e88e22851d?q=80&w=2070&auto=format&fit=crop', // Murchison Falls / Nile
    gallery: [
      'https://images.unsplash.com/photo-1577977465991-667954b1c73a?q=80&w=800&auto=format&fit=crop', // Murchison Falls
      'https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?q=80&w=800&auto=format&fit=crop', // Tree Climbing Lion
      'https://images.unsplash.com/photo-1581451877609-b7b51e60dc2e?q=80&w=800&auto=format&fit=crop'  // Boat Safari/Hippo
    ],
    inclusions: ['Chimp Trekking', 'Gorilla Trekking', 'Kazinga Channel Boat', 'Luxury Lodges'],
    isFeatured: false,
    margin: 0.18
  },
  {
    id: 'jwa_005',
    title: 'Kilimanjaro Summit Challenge',
    provider: 'JackalAdventures',
    description: 'Conquer the Roof of Africa via the scenic Machame Route. Our premium support team ensures the highest summit success rates with maximum comfort.',
    price: 2100,
    currency: 'USD',
    duration: 6,
    location: 'Tanzania',
    category: PackageCategory.ADVENTURE,
    rating: 4.7,
    reviews: 38,
    imageUrl: 'https://images.unsplash.com/photo-1532189617488-8b2737ca371e?q=80&w=2070&auto=format&fit=crop', // Kili Mountain Peak
    gallery: [
      'https://images.unsplash.com/photo-1605553315904-42b788c038c8?q=80&w=800&auto=format&fit=crop', // Hikers on trail
      'https://images.unsplash.com/photo-1600609842388-6e9359e19b44?q=80&w=800&auto=format&fit=crop', // Summit Sign
      'https://images.unsplash.com/photo-1650356557876-8cc0868eb2a6?q=80&w=800&auto=format&fit=crop'  // Above the clouds
    ],
    inclusions: ['Senior Guides', 'Porters & Private Cook', 'High-Altitude Gear', 'All Meals'],
    isFeatured: false,
    margin: 0.15
  },
  {
    id: 'jwa_006',
    title: 'Rwanda: Land of a Thousand Hills',
    provider: 'JackalAdventures',
    description: 'An ultra-luxury escape. Trek the Volcanoes National Park for Gorillas and Golden Monkeys, then relax at Lake Kivu.',
    price: 3500,
    currency: 'USD',
    duration: 4,
    location: 'Rwanda',
    category: PackageCategory.LUXURY,
    rating: 5.0,
    reviews: 21,
    imageUrl: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?q=80&w=2067&auto=format&fit=crop', // Rwanda Landscape Main
    gallery: [
      'https://images.unsplash.com/photo-1541799742878-385208f87493?q=80&w=800&auto=format&fit=crop', // Golden Monkey
      'https://images.unsplash.com/photo-1622312693895-343468205f24?q=80&w=800&auto=format&fit=crop', // Lodge Interior
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800&auto=format&fit=crop'  // Tea Plantations
    ],
    inclusions: ['Gorilla Permit ($1500)', 'Golden Monkey Trek', 'Kigali Genocide Memorial', 'Exclusive Lodge'],
    isFeatured: false,
    margin: 0.30
  }
];

export const MOCK_ACCOMMODATIONS: Accommodation[] = [
  // UGANDA
  {
    id: 'acc_ug_001',
    name: 'Sanctuary Gorilla Forest Camp',
    location: 'Bwindi Impenetrable Forest',
    country: 'Uganda',
    type: 'Luxury Tented Camp',
    priceRange: 'High-End ($800+)',
    description: 'The only camp located inside the national park, offering an intimate gorilla experience.',
    amenities: ['Spa', 'Bathtub with Forest View', 'Private Lounge']
  },
  {
    id: 'acc_ug_002',
    name: 'Clouds Mountain Gorilla Lodge',
    location: 'Bwindi Impenetrable Forest',
    country: 'Uganda',
    type: 'Luxury Lodge',
    priceRange: 'High-End ($1000+)',
    description: 'High-altitude lodge with breathtaking views of the Virunga Volcanoes.',
    amenities: ['Personal Butler', 'Fireplace', 'Community Art']
  },
  {
    id: 'acc_ug_003',
    name: 'Mweya Safari Lodge',
    location: 'Queen Elizabeth National Park',
    country: 'Uganda',
    type: 'Safari Lodge',
    priceRange: 'Mid-Range ($300-500)',
    description: 'Located on a peninsula in the heart of the park, overlooking the Kazinga Channel.',
    amenities: ['Infinity Pool', 'Health Club', 'Boat Launch']
  },
  {
    id: 'acc_ug_004',
    name: 'Hotel No.5',
    location: 'Entebbe',
    country: 'Uganda',
    type: 'Boutique Hotel',
    priceRange: 'Mid-Range ($250+)',
    description: 'A stylish boutique hotel nestled in the leafy suburbs of Entebbe.',
    amenities: ['Spa', 'Pool', 'Fine Dining']
  },
  {
    id: 'acc_ug_005',
    name: 'Kyambura Gorge Lodge',
    location: 'Queen Elizabeth National Park',
    country: 'Uganda',
    type: 'Eco-Luxury Lodge',
    priceRange: 'High ($600+)',
    description: 'Originally a coffee store, this lodge offers sweeping views of the Kyambura Gorge and the savannah.',
    amenities: ['Swimming Pool', 'Personal Butler', 'Massage Service']
  },
  
  // KENYA
  {
    id: 'acc_ke_001',
    name: 'Giraffe Manor',
    location: 'Nairobi',
    country: 'Kenya',
    type: 'Boutique Hotel',
    priceRange: 'Exclusive ($1500+)',
    description: 'Famous for its resident herd of Rothschild giraffe who may visit your morning breakfast table.',
    amenities: ['Giraffe Feeding', 'Orchid House', 'Garden']
  },
  {
    id: 'acc_ke_002',
    name: 'Angama Mara',
    location: 'Masai Mara',
    country: 'Kenya',
    type: 'Luxury Safari Lodge',
    priceRange: 'High-End ($1200+)',
    description: 'Suspended high above the floor of Africa’s Great Rift Valley, overlooking the Mara.',
    amenities: ['Photography Studio', 'Fitness Center', 'Infinity Pool']
  },
  {
    id: 'acc_ke_003',
    name: 'Governors\' Camp',
    location: 'Masai Mara',
    country: 'Kenya',
    type: 'Tented Camp',
    priceRange: 'Mid-High ($600+)',
    description: 'Set in the forest along the winding banks of the Mara River, teeming with wildlife.',
    amenities: ['Bar Tent', 'Game Drives', 'Bush Dinners']
  },
  {
    id: 'acc_ke_004',
    name: 'Hemingways Nairobi',
    location: 'Karen, Nairobi',
    country: 'Kenya',
    type: 'Luxury Hotel',
    priceRange: 'High ($500+)',
    description: 'A plantation-style boutique hotel providing full butler service and sophisticated tranquility.',
    amenities: ['Butler Service', 'Spa', 'Brasserie']
  },
  {
    id: 'acc_ke_005',
    name: 'The Sands at Nomad',
    location: 'Diani Beach',
    country: 'Kenya',
    type: 'Beach Resort',
    priceRange: 'Mid-Range ($300+)',
    description: 'Nestled in 26 acres of pristine coastal forest on Diani Beach.',
    amenities: ['Water Sports', 'Beach Bar', 'Wellness Spa']
  },

  // TANZANIA
  {
    id: 'acc_tz_001',
    name: 'Four Seasons Safari Lodge Serengeti',
    location: 'Serengeti',
    country: 'Tanzania',
    type: 'Luxury Lodge',
    priceRange: 'High-End ($1000+)',
    description: 'Luxury amidst the wilderness, featuring an active watering hole visited by elephant families.',
    amenities: ['Infinity Pool', 'Kura The Spa', 'Discovery Centre']
  },
  {
    id: 'acc_tz_002',
    name: 'Ngorongoro Crater Lodge',
    location: 'Ngorongoro Crater',
    country: 'Tanzania',
    type: 'Luxury Lodge',
    priceRange: 'Exclusive ($1400+)',
    description: 'Perched on the crater rim, offering architecture inspired by Maasai mud and stick manyattas.',
    amenities: ['Private Butler', 'Versailles-style Decor', 'Crater Views']
  },
  {
    id: 'acc_tz_003',
    name: 'Baraza Resort and Spa',
    location: 'Zanzibar',
    country: 'Tanzania',
    type: 'Beach Resort',
    priceRange: 'High ($800+)',
    description: 'A fusion of Arabic, Swahili and Indian design, located on Bwejuu Beach.',
    amenities: ['Water Sports Center', 'Frangipani Spa', 'Villas with Plunge Pools']
  },
   {
    id: 'acc_tz_004',
    name: 'Gran Melia Arusha',
    location: 'Arusha',
    country: 'Tanzania',
    type: 'City Hotel',
    priceRange: 'Mid-Range ($250+)',
    description: 'An oasis within Arusha set out on 18 acres of beautiful landscaped coffee and tea plantations.',
    amenities: ['Roof Top Bar', 'Pool', 'Conference Center']
  },
  {
    id: 'acc_tz_005',
    name: 'Singita Sasakwa Lodge',
    location: 'Serengeti (Grumeti)',
    country: 'Tanzania',
    type: 'Exclusive Lodge',
    priceRange: 'Ultra-Luxury ($2000+)',
    description: 'Turn-of-the-century manor house with panoramic views of the Serengeti plains.',
    amenities: ['Equestrian Center', 'Tennis Courts', 'Private Plunge Pools']
  },

  // RWANDA
  {
    id: 'acc_rw_001',
    name: 'Bisate Lodge',
    location: 'Volcanoes National Park',
    country: 'Rwanda',
    type: 'Luxury Lodge',
    priceRange: 'Exclusive ($2000+)',
    description: 'Located in the natural amphitheatre of an eroded volcanic cone, adjacent to the park.',
    amenities: ['Wine Cellar', 'Library', 'Guided Walks']
  },
  {
    id: 'acc_rw_002',
    name: 'The Retreat',
    location: 'Kigali',
    country: 'Rwanda',
    type: 'Luxury Boutique Hotel',
    priceRange: 'High ($400+)',
    description: 'A 20-room luxury boutique hotel created by the owners of Heaven Restaurant.',
    amenities: ['Solar Heated Pool', 'Yoga Deck', 'Fusion Restaurant']
  },
  {
    id: 'acc_rw_003',
    name: 'Singita Kwitonda Lodge',
    location: 'Volcanoes National Park',
    country: 'Rwanda',
    type: 'Luxury Lodge',
    priceRange: 'Exclusive ($2500+)',
    description: 'Set right on the edge of Volcanoes National Park, offering a sustainable luxury experience.',
    amenities: ['Conservation Room', 'In-suite Massage', 'Farm-to-Table Dining']
  },
  {
    id: 'acc_rw_004',
    name: 'Kigali Serena Hotel',
    location: 'Kigali',
    country: 'Rwanda',
    type: 'Business Hotel',
    priceRange: 'Mid-Range ($250+)',
    description: 'Five-star hotel offering a polished blend of Rwandese heritage and modern comfort.',
    amenities: ['Executive Lounge', 'Maisha Spa', 'Conference Facilities']
  }
];

export const MOCK_ANALYTICS: AnalyticsData = {
  revenue: 1540000,
  bookings: 312,
  conversionRate: 4.2,
  monthlyRevenue: [
    { month: 'Jan', value: 85000 },
    { month: 'Feb', value: 72000 },
    { month: 'Mar', value: 90000 },
    { month: 'Apr', value: 95000 },
    { month: 'May', value: 110000 },
    { month: 'Jun', value: 140000 },
    { month: 'Jul', value: 185000 },
    { month: 'Aug', value: 190000 },
    { month: 'Sep', value: 150000 },
    { month: 'Oct', value: 120000 },
    { month: 'Nov', value: 100000 },
    { month: 'Dec', value: 130000 },
  ],
  popularPackages: [
    { name: 'Bwindi Gorilla Trek', bookings: 98 },
    { name: 'Best of Kenya', bookings: 76 },
    { name: 'Serengeti Safari', bookings: 65 },
    { name: 'Rwanda Luxury', bookings: 32 },
  ]
};