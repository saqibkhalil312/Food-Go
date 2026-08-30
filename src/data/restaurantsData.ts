import { RestaurantBranch, CityPreset, UserLocation } from '../types/restaurant';
import {
  foodGoLogo,
  burgerImage,
  pizzaImage,
  pepperoniPizzaImage,
  bbqChickenPizzaImage,
  trufflePizzaImage,
  chickenImage,
  shawarmaPlatterImage,
  shawarmaRollImage,
  friesImage,
  sandwichImage,
  pastaImage,
  dessertImage,
} from './mockData';

export const GOOGLE_PLAY_CUSTOMER_APP_URL =
  'https://play.google.com/store/apps/details?id=com.worldpacklogistics.customerapp';

// City Presets with accurate coordinate centers and popular areas
export const CITY_PRESETS: CityPreset[] = [
  {
    id: 'isb',
    cityName: 'Islamabad',
    defaultArea: 'F-7 / Blue Area',
    coords: { lat: 33.7294, lng: 73.0931 },
    popularAreas: [
      { name: 'F-7 Markaz / Jinnah Super', lat: 33.7215, lng: 73.0551 },
      { name: 'Blue Area Commercial Hub', lat: 33.7118, lng: 73.0645 },
      { name: 'F-10 Markaz', lat: 33.6931, lng: 73.0125 },
      { name: 'F-11 Markaz', lat: 33.6841, lng: 72.9882 },
      { name: 'G-11 Markaz', lat: 33.6682, lng: 73.0034 },
      { name: 'I-8 Markaz', lat: 33.6689, lng: 73.0762 },
      { name: 'Bahria Town Phase 4 & 7', lat: 33.5255, lng: 73.1098 },
      { name: 'DHA Phase 2 Islamabad', lat: 33.5186, lng: 73.1554 },
    ],
  },
  {
    id: 'rwp',
    cityName: 'Rawalpindi',
    defaultArea: 'Saddar Cantt',
    coords: { lat: 33.5973, lng: 73.0479 },
    popularAreas: [
      { name: 'Saddar Bank Road', lat: 33.5968, lng: 73.0526 },
      { name: 'Commercial Market Satellite Town', lat: 33.6335, lng: 73.0712 },
      { name: 'Chandni Chowk Murree Road', lat: 33.6265, lng: 73.0734 },
      { name: 'Peshawar Road / Westridge', lat: 33.5998, lng: 73.0189 },
      { name: 'Chaklala Scheme 3', lat: 33.5821, lng: 73.0845 },
    ],
  },
  {
    id: 'lhr',
    cityName: 'Lahore',
    defaultArea: 'Gulberg III / MM Alam Road',
    coords: { lat: 31.5204, lng: 74.3587 },
    popularAreas: [
      { name: 'MM Alam Road Gulberg', lat: 31.5126, lng: 74.3531 },
      { name: 'DHA Phase 5 & 6 Commercial', lat: 31.4721, lng: 74.4089 },
      { name: 'Johar Town G-1 Market', lat: 31.4697, lng: 74.2728 },
      { name: 'Mall Road / Faisal Town', lat: 31.4889, lng: 74.3123 },
      { name: 'Model Town Link Road', lat: 31.4815, lng: 74.3267 },
    ],
  },
  {
    id: 'khi',
    cityName: 'Karachi',
    defaultArea: 'Clifton Block 4',
    coords: { lat: 24.8607, lng: 67.0011 },
    popularAreas: [
      { name: 'Clifton / Boat Basin', lat: 24.8238, lng: 67.0315 },
      { name: 'DHA Phase 6 / Khayaban-e-Shahbaz', lat: 24.7954, lng: 67.0652 },
      { name: 'Gulshan-e-Iqbal Block 13-D', lat: 24.9204, lng: 67.0982 },
      { name: 'North Nazimabad Block B', lat: 24.9392, lng: 67.0345 },
    ],
  },
  {
    id: 'pew',
    cityName: 'Peshawar',
    defaultArea: 'University Road',
    coords: { lat: 34.0151, lng: 71.5249 },
    popularAreas: [
      { name: 'University Road / Jamrud Road', lat: 33.9982, lng: 71.4921 },
      { name: 'Hayatabad Phase 3 Commercial', lat: 33.9781, lng: 71.4423 },
      { name: 'Saddar Cantt Peshawar', lat: 34.0045, lng: 71.5421 },
    ],
  },
  {
    id: 'mul',
    cityName: 'Multan',
    defaultArea: 'Gulgasht Colony',
    coords: { lat: 30.1575, lng: 71.5249 },
    popularAreas: [
      { name: 'Gulgasht Commercial Market', lat: 30.2241, lng: 71.4789 },
      { name: 'Cantt Mall Plaza', lat: 30.1872, lng: 71.4512 },
    ],
  },
  {
    id: 'fsd',
    cityName: 'Faisalabad',
    defaultArea: 'D-Ground Commercial',
    coords: { lat: 31.4504, lng: 73.135 },
    popularAreas: [
      { name: 'D-Ground People’s Colony', lat: 31.4082, lng: 73.1098 },
      { name: 'Kohinoor City Commercial', lat: 31.4215, lng: 73.1254 },
    ],
  },
];

// Rich Restaurants & Pizza Shops with coordinates in main cities
export const RESTAURANTS_DATABASE: RestaurantBranch[] = [
  // 1. Food Go Central Hub (Islamabad F-7)
  {
    id: 'rest-foodgo-f7',
    name: 'Food Go Express Gourmet Burgers & Grill Hub',
    type: 'fast_food',
    tagline: '100% Prime Smashed Beef & Crispy Chicken Loaded Buns',
    cuisineTags: ['Burgers', 'Fries', 'Fast Food', 'Beverages'],
    city: 'Islamabad',
    areaName: 'F-7 Markaz / Jinnah Super',
    address: 'Shop 14, Food Street, F-7 Markaz, Islamabad',
    coords: { lat: 33.722, lng: 73.056 },
    image: burgerImage,
    logo: foodGoLogo,
    rating: 4.9,
    reviewCount: 540,
    isOpen: true,
    openingHours: '11:00 AM - 03:00 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 0,
    freeDeliveryThreshold: 499,
    minOrder: 350,
    phone: '+92 316 0999557',
    specialDeals: 'Buy 1 Double Smash Burger Get Loaded Fries Free',
    popularDishNames: [
      'Food Go Grand Double Smash Burger',
      'Loaded Cheesy Gourmet Fries Platter',
      'Crispy Zinger Crunch Burger',
    ],
    signatureCategory: 'Burgers',
  },

  // 2. Bait-el-Shawarma & Grills (Islamabad Blue Area / I-8)
  {
    id: 'rest-bait-shawarma-blue',
    name: 'Bait-el-Shawarma & Charcoal Grills',
    type: 'restaurant',
    tagline: 'Authentic Lebanese Charcoal Shawarma & BBQ Platters',
    cuisineTags: ['Shawarma', 'Wraps', 'Platters', 'Middle Eastern'],
    city: 'Islamabad',
    areaName: 'Blue Area Commercial Hub',
    address: 'Fazl-e-Haq Road, Blue Area, Islamabad',
    coords: { lat: 33.7125, lng: 73.0655 },
    image: shawarmaPlatterImage,
    rating: 4.9,
    reviewCount: 490,
    isOpen: true,
    openingHours: '12:00 PM - 02:30 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 49,
    freeDeliveryThreshold: 850,
    minOrder: 300,
    phone: '+92 316 0999561',
    specialDeals: 'Buy 2 Jumbo Lebanese Shawarmas Get 1 Classic Fries Free',
    popularDishNames: ['Authentic Lebanese Shawarma Wrap', 'Garlic Toum Dip Platter', 'BBQ Chicken Wrap'],
    signatureCategory: 'Shawarma',
  },

  // 3. Golden Broast & Fried Chicken (Islamabad F-10)
  {
    id: 'rest-smash-grill-f10',
    name: 'Golden Crisp Broast & Wings House',
    type: 'restaurant',
    tagline: '12-Spice Secret Recipe Crispy Fried Chicken Buckets',
    cuisineTags: ['Fried Chicken', 'Burgers', 'Fries', 'Fast Food'],
    city: 'Islamabad',
    areaName: 'F-10 Markaz',
    address: 'Civic Center, F-10 Markaz, Islamabad',
    coords: { lat: 33.6942, lng: 73.0135 },
    image: chickenImage,
    rating: 4.8,
    reviewCount: 620,
    isOpen: true,
    openingHours: '01:00 PM - 03:30 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 49,
    freeDeliveryThreshold: 899,
    minOrder: 400,
    phone: '+92 316 0999559',
    specialDeals: '8 Pcs Fried Chicken Family Bucket + Garlic Rolls for Rs. 1,650',
    popularDishNames: ['Golden Crispy Chicken Bucket', 'Zinger Fillet Burger', 'Spicy Garlic Mayo Fries'],
    signatureCategory: 'Fried Chicken',
  },

  // 4. Golden Broast & Fried Chicken (Rawalpindi Saddar)
  {
    id: 'rest-golden-broast-saddar',
    name: 'Golden Crisp Broast & Wings House',
    type: 'restaurant',
    tagline: '12-Spice Secret Recipe Crispy Fried Chicken Buckets',
    cuisineTags: ['Fried Chicken', 'Burgers', 'Fries', 'Fast Food'],
    city: 'Rawalpindi',
    areaName: 'Saddar Bank Road',
    address: 'Haider Road, Saddar Cantt, Rawalpindi',
    coords: { lat: 33.5975, lng: 73.0535 },
    image: chickenImage,
    rating: 4.7,
    reviewCount: 410,
    isOpen: true,
    openingHours: '11:30 AM - 02:00 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 39,
    freeDeliveryThreshold: 799,
    minOrder: 350,
    phone: '+92 316 0999560',
    specialDeals: '8 Pcs Fried Chicken Family Bucket + 4 Garlic Rolls + Fries for Rs. 1,650',
    popularDishNames: ['Golden Crispy Chicken Bucket', 'Zinger Fillet Burger', 'Spicy Garlic Mayo Fries'],
    signatureCategory: 'Fried Chicken',
  },

  // 5. Bait-el-Shawarma & Grills (Islamabad I-8)
  {
    id: 'rest-bait-shawarma-i8',
    name: 'Bait-el-Shawarma & Charcoal Grills',
    type: 'restaurant',
    tagline: 'Authentic Lebanese Charcoal Shawarma & BBQ Platters',
    cuisineTags: ['Shawarma', 'Wraps', 'Platters', 'Middle Eastern'],
    city: 'Islamabad',
    areaName: 'I-8 Markaz',
    address: 'Executive Plaza, I-8 Markaz, Islamabad',
    coords: { lat: 33.6695, lng: 73.077 },
    image: shawarmaRollImage,
    rating: 4.9,
    reviewCount: 490,
    isOpen: true,
    openingHours: '12:00 PM - 02:30 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 49,
    freeDeliveryThreshold: 850,
    minOrder: 300,
    phone: '+92 316 0999561',
    specialDeals: 'Buy 2 Jumbo Lebanese Shawarmas Get 1 Classic Fries Free',
    popularDishNames: ['Authentic Lebanese Shawarma Wrap', 'Garlic Toum Dip Platter', 'BBQ Chicken Wrap'],
    signatureCategory: 'Shawarma',
  },

  // 6. Broadway Stone-Oven Pizza (Lahore MM Alam)
  {
    id: 'rest-broadway-lhr',
    name: 'Broadway Stone-Oven Pizzeria',
    type: 'pizza_shop',
    tagline: 'Massive 20-inch Slices & Stuffed Garlic Crusts',
    cuisineTags: ['Pizza', 'Fast Food', 'Garlic Bread', 'Dips'],
    city: 'Lahore',
    areaName: 'MM Alam Road Gulberg',
    address: 'MM Alam Road, Gulberg III, Lahore',
    coords: { lat: 31.5135, lng: 74.354 },
    image: bbqChickenPizzaImage,
    rating: 4.8,
    reviewCount: 750,
    isOpen: true,
    openingHours: '11:00 AM - 04:00 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 49,
    freeDeliveryThreshold: 999,
    minOrder: 500,
    phone: '+92 316 0999562',
    specialDeals: 'Midnight Madness: 30% Off on All Large Crust Pizzas after 11 PM',
    popularDishNames: ['Dancing Fajita Pizza', 'Cheesy Garlic Breadsticks', 'Lava Chocolate Cake'],
    signatureCategory: 'Pizza',
  },

  // 7. Cheezy Valley Pizza & Subs (Islamabad F-11)
  {
    id: 'rest-cheezy-valley-f11',
    name: 'Cheezy Valley Pizza & Toasted Subs',
    type: 'pizza_shop',
    tagline: 'Overflowing Mozzarella & Deep Dish Specialties',
    cuisineTags: ['Pizza', 'Sandwiches', 'Pasta', 'Fast Food'],
    city: 'Islamabad',
    areaName: 'F-11 Markaz',
    address: 'Shop 8, Sunrise Plaza, F-11 Markaz, Islamabad',
    coords: { lat: 33.685, lng: 72.989 },
    image: sandwichImage,
    rating: 4.7,
    reviewCount: 310,
    isOpen: true,
    openingHours: '12:00 PM - 02:00 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 49,
    freeDeliveryThreshold: 800,
    minOrder: 400,
    phone: '+92 316 0999563',
    specialDeals: 'Double Cheese Club Sandwich + Mini Pizza Slice Combo Rs. 899',
    popularDishNames: ['Food Go Royal Triple-Decker Club Sandwich', 'Deep Dish Pepperoni Pizza', 'Mozzarella Sticks'],
    signatureCategory: 'Sandwiches',
  },

  // 8. Fire-Baked Italian Pizza Shack (Karachi Clifton)
  {
    id: 'rest-firebaked-khi',
    name: 'Fire-Baked Italian Pizza Shack',
    type: 'pizza_shop',
    tagline: 'Crispy Thin Crust & Spicy Chicken Tikka Melts',
    cuisineTags: ['Pizza', 'Fast Food', 'Italian', 'Wings'],
    city: 'Karachi',
    areaName: 'Clifton / Boat Basin',
    address: 'Boat Basin Food Court, Block 5, Clifton, Karachi',
    coords: { lat: 24.8245, lng: 67.0325 },
    image: pepperoniPizzaImage,
    rating: 4.8,
    reviewCount: 520,
    isOpen: true,
    openingHours: '12:00 PM - 04:00 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 49,
    freeDeliveryThreshold: 999,
    minOrder: 450,
    phone: '+92 316 0999564',
    specialDeals: 'Clifton Special: 2 Large Pizzas + 6 Pcs Wings for Rs. 2,299',
    popularDishNames: ['Boat Basin Spicy Chicken Pizza', 'Stuffed Cheesy Bites', 'Peri Peri Fries'],
    signatureCategory: 'Pizza',
  },

  // 9. Bahria Town Pizza Express & Cafe (Bahria Phase 4)
  {
    id: 'rest-bahria-pizza',
    name: 'Bahria Town Pizza Express & Cafe',
    type: 'pizza_shop',
    tagline: 'Fast 20-Min Delivery across Bahria Phases 1-8',
    cuisineTags: ['Pizza', 'Burgers', 'Fries', 'Fast Food'],
    city: 'Islamabad',
    areaName: 'Bahria Town Phase 4 & 7',
    address: 'Civic Center, Phase 4, Bahria Town, Islamabad/Rawalpindi',
    coords: { lat: 33.5262, lng: 73.111 },
    image: trufflePizzaImage,
    rating: 4.9,
    reviewCount: 460,
    isOpen: true,
    openingHours: '11:00 AM - 03:00 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 0,
    freeDeliveryThreshold: 600,
    minOrder: 350,
    phone: '+92 316 0999565',
    specialDeals: 'Free Delivery to All Bahria Phases + 20% Discount Voucher',
    popularDishNames: ['Bahria Feast Stuffed Pizza', 'Crispy Patty Burger', 'Loaded Cheese Fries'],
    signatureCategory: 'Pizza',
  },

  // 10. The Loaded Fries & Zinger Shack (Commercial Market Rawalpindi)
  {
    id: 'rest-loaded-fries-rwp',
    name: 'The Loaded Fries & Zinger Shack',
    type: 'fast_food',
    tagline: 'Sizzling Cheesy Fries, Zinger Burgers & Onion Rings',
    cuisineTags: ['Fries', 'Burgers', 'Fast Food', 'Snacks'],
    city: 'Rawalpindi',
    areaName: 'Commercial Market Satellite Town',
    address: 'Main Commercial Market, Satellite Town, Rawalpindi',
    coords: { lat: 33.634, lng: 73.072 },
    image: friesImage,
    rating: 4.8,
    reviewCount: 390,
    isOpen: true,
    openingHours: '01:00 PM - 03:00 AM',
    deliveryAvailable: true,
    baseDeliveryFee: 39,
    freeDeliveryThreshold: 750,
    minOrder: 300,
    phone: '+92 316 0999566',
    specialDeals: 'Monster Loaded Cheesy Fries Platter + 2 Cans Drink for Rs. 799',
    popularDishNames: ['Loaded Cheesy Gourmet Fries Platter', 'Spicy Fire Zinger Burger', 'Crispy Onion Rings'],
    signatureCategory: 'Fries',
  },
];

// Haversine formula to compute accurate distance in kilometers
export function calculateDistanceKm(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth radius in KM
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const d = R * c;
  return Math.round(d * 10) / 10; // Round to 1 decimal place
}

// Calculate dynamic delivery ETA based on distance
export function getEstimatedDeliveryTime(distanceKm: number): {
  minMins: number;
  maxMins: number;
  etaString: string;
  isQuick: boolean;
} {
  if (distanceKm <= 1.5) {
    return { minMins: 15, maxMins: 20, etaString: '15-20 mins', isQuick: true };
  } else if (distanceKm <= 3.5) {
    return { minMins: 20, maxMins: 25, etaString: '20-25 mins', isQuick: true };
  } else if (distanceKm <= 6.0) {
    return { minMins: 25, maxMins: 35, etaString: '25-35 mins', isQuick: false };
  } else if (distanceKm <= 10.0) {
    return { minMins: 35, maxMins: 45, etaString: '35-45 mins', isQuick: false };
  } else {
    const minM = Math.round(30 + distanceKm * 2);
    const maxM = minM + 15;
    return { minMins: minM, maxMins: maxM, etaString: `${minM}-${maxM} mins`, isQuick: false };
  }
}

// Calculate dynamic delivery fee based on distance
export function calculateDeliveryFee(
  baseFee: number,
  distanceKm: number,
  orderTotal: number,
  freeThreshold: number
): number {
  if (orderTotal >= freeThreshold) {
    return 0;
  }
  if (distanceKm <= 2.0) {
    return baseFee === 0 ? 0 : baseFee;
  }
  // Extra Rs. 15 per km beyond 2 km
  const extraKm = distanceKm - 2.0;
  return Math.round(baseFee + extraKm * 15);
}
