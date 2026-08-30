import { FoodCategory, FoodItem, Coupon, Testimonial, DeliveryAddress, PaymentMethod, Order } from '../types/food';

// Import the distinct, high quality generated food pictures and brand logo
import burgerImage from '../assets/images/hero_burger_combo_1787939275050.jpg';
import pizzaImage from '../assets/images/artisan_pizza_feast_1787939291690.jpg'; // Supreme Artisan Pizza
import pepperoniPizzaImage from '../assets/images/gourmet_pepperoni_pizza_1788084291567.jpg'; // Pepperoni Mozzarella Pizza
import bbqChickenPizzaImage from '../assets/images/bbq_chicken_pizza_1788084308595.jpg'; // Smoky BBQ Chicken Pizza
import trufflePizzaImage from '../assets/images/truffle_mushroom_pizza_1788084326910.jpg'; // Truffle Four Cheese Pizza
import chickenImage from '../assets/images/crispy_fried_chicken_1787939309248.jpg';
import shawarmaImage from '../assets/images/gourmet_shawarma_wrap_1787939326215.jpg'; // ONLY used in 1 single featured showcase
import shawarmaPlatterImage from '../assets/images/shawarma_platter_dish_1788082755792.jpg'; // Distinct shawarma platter
import shawarmaRollImage from '../assets/images/spicy_shawarma_roll_1788082781770.jpg'; // Distinct shawarma roll
import friesImage from '../assets/images/loaded_gourmet_fries_1787940449226.jpg';
import sandwichImage from '../assets/images/gourmet_club_sandwich_1787942088996.jpg';
import pastaImage from '../assets/images/creamy_alfredo_pasta_1788084362868.jpg';
import dessertImage from '../assets/images/chocolate_lava_cake_1788084382853.jpg';
import foodGoLogo from '../assets/images/food_go_logo_1787939950740.jpg';

export {
  foodGoLogo,
  burgerImage,
  pizzaImage,
  pepperoniPizzaImage,
  bbqChickenPizzaImage,
  trufflePizzaImage,
  chickenImage,
  shawarmaImage,
  shawarmaPlatterImage,
  shawarmaRollImage,
  friesImage,
  sandwichImage,
  pastaImage,
  dessertImage,
};

export interface SliderSlide {
  id: string;
  title: string;
  subtitle: string;
  category: FoodCategory | 'All';
  badge: string;
  badgeColor: string;
  price: number;
  originalPrice: number;
  rating: number;
  image: string;
}

export const MENU_SLIDER_ITEMS: SliderSlide[] = [
  {
    id: 'foodgo-brand-intro',
    title: 'Food Go - Express Gourmet Delivery',
    subtitle: '100% Halal fresh ingredients, super-fast 20-25 mins doorstep delivery',
    category: 'All',
    badge: 'Official Brand Special • 30% OFF',
    badgeColor: 'bg-red-600',
    price: 699,
    originalPrice: 999,
    rating: 5.0,
    image: foodGoLogo,
  },
  {
    id: 'food-burger-1',
    title: 'Grand Double Smash Burger Combo',
    subtitle: '100% prime beef patties, molten cheddar & caramelized onions',
    category: 'Burgers',
    badge: 'Chef Special • 25% OFF',
    badgeColor: 'bg-red-600',
    price: 850,
    originalPrice: 1050,
    rating: 4.9,
    image: burgerImage,
  },
  {
    id: 'food-pizza-1',
    title: 'Artisan Wood-Fired Pepperoni Pizza',
    subtitle: 'Golden bubbly crust, crispy pepperoni cups & molten mozzarella',
    category: 'Pizza',
    badge: 'Bestseller • Hot Deal',
    badgeColor: 'bg-amber-600',
    price: 1450,
    originalPrice: 1750,
    rating: 4.9,
    image: pepperoniPizzaImage,
  },
  {
    id: 'food-chicken-1',
    title: 'Golden Crispy Fried Chicken Bucket',
    subtitle: 'Secret 12-spice recipe, golden crunch outside & tender juicy inside',
    category: 'Fried Chicken',
    badge: 'Family Bucket • 20% OFF',
    badgeColor: 'bg-orange-600',
    price: 1299,
    originalPrice: 1599,
    rating: 4.8,
    image: chickenImage,
  },
  {
    id: 'food-shawarma-1',
    title: 'Authentic Lebanese Gourmet Shawarma',
    subtitle: 'Marinated slow-roasted chicken slices, garlic toum & pickled cucumbers',
    category: 'Shawarma',
    badge: 'Street Food King',
    badgeColor: 'bg-emerald-600',
    price: 520,
    originalPrice: 620,
    rating: 4.9,
    image: shawarmaRollImage,
  },
  {
    id: 'food-slider-sandwich',
    title: 'Food Go Royal Triple-Decker Club Sandwich',
    subtitle: 'Triple toasted layers, succulent chicken, cheddar & signature herb mayo',
    category: 'Sandwiches',
    badge: 'Chef Choice • Fresh',
    badgeColor: 'bg-emerald-600',
    price: 680,
    originalPrice: 850,
    rating: 4.9,
    image: sandwichImage,
  },
  {
    id: 'food-fries-1',
    title: 'Loaded Cheesy Gourmet Fries Platter',
    subtitle: 'Golden fries smothered in hot cheddar sauce, crispy bits & spicy jalapenos',
    category: 'Fries',
    badge: 'New Cravings Alert',
    badgeColor: 'bg-rose-600',
    price: 490,
    originalPrice: 590,
    rating: 4.7,
    image: friesImage,
  },
];

export const BUSINESS_INFO = {
  brandName: 'Food Go',
  businessType: 'Online Fast Food Delivery',
  phone: '03070786804',
  email: 'worldpack2023@gmail.com',
  company: 'Abixion Digital Marketing Pvt Limited',
  tagline: 'Delicious Food, Delivered Fast.',
  supportHours: '24/7 Delivery & Customer Support',
  address: 'Commercial Plaza, Fast Delivery Hub, City Center',
  logo: foodGoLogo,
};

export const CATEGORIES: { name: FoodCategory; icon: string; count: number; description: string; bannerImg?: string }[] = [
  { name: 'Burgers', icon: '🍔', count: 8, description: 'Juicy smashed beef & grilled chicken burgers', bannerImg: burgerImage },
  { name: 'Pizza', icon: '🍕', count: 6, description: 'Wood-fired crust with molten mozzarella & toppings', bannerImg: pizzaImage },
  { name: 'Fried Chicken', icon: '🍗', count: 5, description: 'Ultra-crispy golden spiced chicken buckets', bannerImg: chickenImage },
  { name: 'Shawarma', icon: '🌯', count: 4, description: 'Authentic rolled garlic & tahini shawarma wraps', bannerImg: shawarmaPlatterImage },
  { name: 'Sandwiches', icon: '🥪', count: 5, description: 'Toasted club sandwiches & submarine melts', bannerImg: sandwichImage },
  { name: 'Fries', icon: '🍟', count: 6, description: 'Loaded curly, waffle & masala crispy fries', bannerImg: friesImage },
  { name: 'Pasta', icon: '🍝', count: 4, description: 'Creamy Alfredo, spicy Arrabiata & cheesy bakes', bannerImg: pastaImage },
  { name: 'Wraps', icon: '🌮', count: 4, description: 'Crispy chicken tenders & fajita tortilla wraps', bannerImg: shawarmaRollImage },
  { name: 'Desserts', icon: '🍰', count: 5, description: 'Molten lava cakes, churros & Belgian waffles', bannerImg: dessertImage },
  { name: 'Beverages', icon: '🥤', count: 6, description: 'Chilled soft drinks, iced teas & thick milkshakes' },
];

export const FOOD_ITEMS: FoodItem[] = [
  // 1. Signature Gourmet Club Sandwich (USES SANDWICH IMAGE)
  {
    id: 'food-burger-1',
    name: 'Food Go Royal Triple-Decker Club Sandwich',
    category: 'Sandwiches',
    description: 'Triple-layered toasted golden bread packed with seasoned grilled chicken, fried farm egg, melted cheddar, crisp lettuce, ripe tomatoes, and signature herb garlic mayo. Served with dipping sauce.',
    price: 680,
    originalPrice: 850,
    discountBadge: '20% OFF',
    rating: 4.9,
    reviewCount: 420,
    deliveryTime: '15-20 mins',
    calories: 580,
    isPopular: true,
    isFeatured: true,
    image: sandwichImage,
    addonGroups: [
      {
        id: 'bread',
        title: 'Choose Bread Type',
        required: true,
        type: 'single',
        options: [
          { name: 'Golden Toasted Brioche', price: 0 },
          { name: 'Whole Wheat Multi-Grain', price: 40 },
          { name: 'Garlic Butter Toasted Bread', price: 60 },
        ],
      },
      {
        id: 'spice',
        title: 'Spice & Sauce Level',
        required: true,
        type: 'single',
        options: [
          { name: 'Mild & Creamy Herb Mayo', price: 0 },
          { name: 'Medium Zesty Honey Mustard', price: 0 },
          { name: 'Spicy Sriracha Chili Kick 🔥', price: 0 },
        ],
      },
      {
        id: 'extras',
        title: 'Delicious Add-ons',
        type: 'multiple',
        options: [
          { name: 'Extra Cheddar Cheese Slice', price: 80 },
          { name: 'Crispy Fried Egg Extra', price: 70 },
          { name: 'Spicy Garlic Mayo Dip', price: 50 },
          { name: 'Add Seasoned French Fries & Soft Drink', price: 280 },
        ],
      },
    ],
  },

  // 2. Artisanal Pepperoni Pizza (USES DISTINCT PEPPERONI PIZZA IMAGE)
  {
    id: 'food-pizza-1',
    name: 'Artisan Wood-Fired Pepperoni & Mozzarella Pizza',
    category: 'Pizza',
    description: 'Hand-stretched sourdough crust topped with rich San Marzano tomato sauce, double pepperoni cups, fresh basil, and bubbling whole-milk mozzarella.',
    price: 1450,
    originalPrice: 1750,
    discountBadge: 'BESTSELLER',
    rating: 4.95,
    reviewCount: 560,
    deliveryTime: '25-30 mins',
    calories: 1120,
    isPopular: true,
    isFeatured: true,
    image: pepperoniPizzaImage,
    addonGroups: [
      {
        id: 'crust',
        title: 'Crust Type',
        required: true,
        type: 'single',
        options: [
          { name: 'Thin & Crispy Artisan', price: 0 },
          { name: 'Cheesy Garlic Stuffed Crust', price: 220 },
          { name: 'Deep Pan Fluffy', price: 120 },
        ],
      },
      {
        id: 'pizza-size',
        title: 'Select Size',
        required: true,
        type: 'single',
        options: [
          { name: 'Medium 10" (6 Slices)', price: 0 },
          { name: 'Large 13" (8 Slices)', price: 400 },
          { name: 'Jumbo Party 16" (12 Slices)', price: 750 },
        ],
      },
      {
        id: 'pizza-extras',
        title: 'Extra Toppings',
        type: 'multiple',
        options: [
          { name: 'Extra Mozzarella Layer', price: 180 },
          { name: 'Black Olives & Mushrooms', price: 120 },
          { name: 'Hot Honey Drizzle', price: 90 },
          { name: 'Signature Ranch Dip', price: 70 },
        ],
      },
    ],
  },

  // 2B. Smoky BBQ Chicken Pizza (USES DISTINCT BBQ PIZZA IMAGE)
  {
    id: 'food-pizza-2',
    name: 'Smoky BBQ Grilled Chicken & Caramelized Onion Pizza',
    category: 'Pizza',
    description: 'Freshly baked artisan crust layered with sweet & smoky hickory BBQ glaze, tender grilled chicken chunks, red onions, and melted golden mozzarella cheese.',
    price: 1520,
    originalPrice: 1800,
    discountBadge: 'CHEF PICK',
    rating: 4.88,
    reviewCount: 390,
    deliveryTime: '25-30 mins',
    calories: 1080,
    isPopular: true,
    image: bbqChickenPizzaImage,
    addonGroups: [
      {
        id: 'crust',
        title: 'Crust Type',
        required: true,
        type: 'single',
        options: [
          { name: 'Thin & Crispy Artisan', price: 0 },
          { name: 'Cheesy Garlic Stuffed Crust', price: 220 },
          { name: 'Deep Pan Fluffy', price: 120 },
        ],
      },
      {
        id: 'pizza-size',
        title: 'Select Size',
        required: true,
        type: 'single',
        options: [
          { name: 'Medium 10" (6 Slices)', price: 0 },
          { name: 'Large 13" (8 Slices)', price: 400 },
          { name: 'Jumbo Party 16" (12 Slices)', price: 750 },
        ],
      },
    ],
  },

  // 2C. Truffle Four-Cheese & Wild Mushroom Pizza (USES DISTINCT TRUFFLE PIZZA IMAGE)
  {
    id: 'food-pizza-3',
    name: 'Italian Truffle Four-Cheese & Wild Mushroom Pizza',
    category: 'Pizza',
    description: 'Neapolitan white pizza with truffle-infused cream sauce, sautéed portobello mushrooms, whole milk mozzarella, parmesan shavings, and aromatic fresh oregano.',
    price: 1650,
    originalPrice: 1950,
    discountBadge: 'GOURMET',
    rating: 4.92,
    reviewCount: 280,
    deliveryTime: '25-30 mins',
    calories: 990,
    isPopular: true,
    image: trufflePizzaImage,
    addonGroups: [
      {
        id: 'crust',
        title: 'Crust Type',
        required: true,
        type: 'single',
        options: [
          { name: 'Thin & Crispy Artisan', price: 0 },
          { name: 'Cheesy Garlic Stuffed Crust', price: 220 },
        ],
      },
      {
        id: 'pizza-size',
        title: 'Select Size',
        required: true,
        type: 'single',
        options: [
          { name: 'Medium 10" (6 Slices)', price: 0 },
          { name: 'Large 13" (8 Slices)', price: 400 },
          { name: 'Jumbo Party 16" (12 Slices)', price: 750 },
        ],
      },
    ],
  },

  // 3. Crispy Fried Chicken (USES IMAGE 3)
  {
    id: 'food-chicken-1',
    name: 'Golden Crunchy Fried Chicken Bucket (6 Pcs)',
    category: 'Fried Chicken',
    description: 'Secretly spiced tender bone-in chicken pieces fried to golden perfection with a shatteringly crisp crust. Served with garlic dip and fresh coleslaw.',
    price: 1290,
    originalPrice: 1550,
    discountBadge: 'SPECIAL DEAL',
    rating: 4.88,
    reviewCount: 380,
    deliveryTime: '20-25 mins',
    calories: 940,
    isPopular: true,
    isFeatured: true,
    image: chickenImage,
    addonGroups: [
      {
        id: 'flavor',
        title: 'Seasoning Blend',
        required: true,
        type: 'single',
        options: [
          { name: 'Original Crispy Herb Blend', price: 0 },
          { name: 'Hot & Spicy Chili Crunch 🔥', price: 0 },
          { name: 'Honey Glazed Garlic', price: 80 },
        ],
      },
      {
        id: 'sides',
        title: 'Add Combos & Sides',
        type: 'multiple',
        options: [
          { name: 'Large Peri Peri Fries', price: 220 },
          { name: 'Creamy Coleslaw Bowl', price: 110 },
          { name: '2 Butter Dinner Buns', price: 80 },
          { name: '1.5L Chilled Soft Drink', price: 190 },
        ],
      },
    ],
  },

  // 4. Gourmet Shawarma (USES SHAWARMA PLATTER IMAGE)
  {
    id: 'food-shawarma-1',
    name: 'Classic Beirut Spiced Chicken Shawarma Platter',
    category: 'Shawarma',
    description: 'Marinated spit-roasted chicken breast rolled in thin warm Lebanese flatbread with creamy toum garlic sauce, pickled cucumbers, and salted golden fries.',
    price: 590,
    originalPrice: 720,
    discountBadge: '18% OFF',
    rating: 4.85,
    reviewCount: 310,
    deliveryTime: '15-20 mins',
    calories: 620,
    isPopular: true,
    isFeatured: true,
    image: shawarmaPlatterImage,
    addonGroups: [
      {
        id: 'style',
        title: 'Shawarma Style',
        required: true,
        type: 'single',
        options: [
          { name: 'Classic Wrapped (Saj Bread)', price: 0 },
          { name: 'Arabic Cut Platter (With Dip & Fries)', price: 180 },
          { name: 'Open Bowl with Spiced Rice', price: 150 },
        ],
      },
      {
        id: 'shawarma-extras',
        title: 'Add-ons & Sauces',
        type: 'multiple',
        options: [
          { name: 'Extra Toum Garlic Sauce', price: 50 },
          { name: 'Spicy Harissa Chili Sauce', price: 40 },
          { name: 'Extra Chicken Stuffing', price: 160 },
          { name: 'Pickled Turnips & Jalapenos', price: 60 },
        ],
      },
    ],
  },

  // Additional Menu Items
  {
    id: 'food-sandwich-1',
    name: 'Food Go Royal Club Sandwich',
    category: 'Sandwiches',
    description: 'Triple-layered toasted bread packed with grilled shredded chicken, fried egg, cheese slice, lettuce, tomato, and seasoned herb mayo.',
    price: 680,
    originalPrice: 800,
    rating: 4.7,
    reviewCount: 195,
    deliveryTime: '15-20 mins',
    calories: 550,
    isPopular: true,
    image: sandwichImage,
  },
  {
    id: 'food-fries-1',
    name: 'Loaded Cheesy Dynamite Fries',
    category: 'Fries',
    description: 'Crispy skin-on fries smothered in molten cheddar cheese sauce, fiery sriracha mayo, diced jalapenos, and crispy chicken bits.',
    price: 490,
    originalPrice: 580,
    rating: 4.9,
    reviewCount: 440,
    deliveryTime: '15-20 mins',
    calories: 610,
    isPopular: true,
    image: friesImage,
  },
  {
    id: 'food-pasta-1',
    name: 'Creamy Fettuccine Chicken Alfredo',
    category: 'Pasta',
    description: 'Al dente fettuccine tossed in a rich, buttery parmesan cream sauce topped with herb-grilled chicken slices and garlic bread.',
    price: 950,
    originalPrice: 1150,
    rating: 4.8,
    reviewCount: 220,
    deliveryTime: '25-30 mins',
    calories: 820,
    image: pastaImage,
  },
  {
    id: 'food-wrap-1',
    name: 'Spicy Zesty Chicken Tender Wrap',
    category: 'Wraps',
    description: 'Crispy fried chicken tenders with ranch dressing, shredded lettuce, cheddar cheese, wrapped tightly in a warm flour tortilla.',
    price: 520,
    originalPrice: 620,
    rating: 4.75,
    reviewCount: 180,
    deliveryTime: '15-20 mins',
    calories: 510,
    image: shawarmaRollImage,
  },
  {
    id: 'food-dessert-1',
    name: 'Warm Belgian Chocolate Molten Lava Cake',
    category: 'Desserts',
    description: 'Decadent dark chocolate cake with a warm flowing fudge center, dusted with icing sugar and cocoa powder.',
    price: 450,
    originalPrice: 520,
    rating: 4.92,
    reviewCount: 310,
    deliveryTime: '15-20 mins',
    calories: 480,
    image: dessertImage,
  },
  {
    id: 'food-beverage-1',
    name: 'Chilled Mango Mint Ice Splash',
    category: 'Beverages',
    description: 'Fresh sparkling beverage infused with ripe Alphonso mango nectar, fresh mint leaves, lemon zest, and crushed ice.',
    price: 280,
    originalPrice: 320,
    rating: 4.85,
    reviewCount: 160,
    deliveryTime: '10-15 mins',
    calories: 140,
    image: burgerImage,
  },
];

export const PROMO_COUPONS: Coupon[] = [
  {
    code: 'FOODGO50',
    discountPercent: 50,
    minOrder: 1000,
    description: 'Flat 50% discount on orders above Rs. 1000 (Max Rs. 500)',
    expiryDate: '2026-12-31',
  },
  {
    code: 'WELCOME20',
    discountPercent: 20,
    minOrder: 500,
    description: '20% off for all new Food Go foodies',
    expiryDate: '2026-12-31',
  },
  {
    code: 'FREEDELIVERY',
    discountAmount: 150,
    minOrder: 800,
    description: '100% Free doorstep delivery on orders above Rs. 800',
    expiryDate: '2026-12-31',
  },
  {
    code: 'CRUNCH30',
    discountPercent: 30,
    minOrder: 1200,
    description: '30% off on Fried Chicken & Burgers combo feast',
    expiryDate: '2026-12-31',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    userName: 'Hamza Farooq',
    userCity: 'Lahore',
    rating: 5,
    comment: 'Food Go is hands down the fastest delivery in town! The Grand Smash Burger arrived piping hot with crispy fries in under 22 minutes.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    favoriteDish: 'Food Go Grand Double Smash Burger',
    date: '2 days ago',
  },
  {
    id: 't2',
    userName: 'Ayesha Siddiqui',
    userCity: 'Karachi',
    rating: 5,
    comment: 'The wood-fired pepperoni pizza has that authentic Italian sourdough crust and real stretchy cheese. Live tracking was super accurate!',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    favoriteDish: 'Artisan Wood-Fired Pizza',
    date: 'Yesterday',
  },
  {
    id: 't3',
    userName: 'Zain Ul Abideen',
    userCity: 'Islamabad',
    rating: 5,
    comment: 'Ordered the 6 pcs fried chicken bucket for family night. Crispy, non-greasy, and the garlic dip is addictive! 10/10 service by Abixion Digital Marketing.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    favoriteDish: 'Golden Crunchy Fried Chicken',
    date: '3 days ago',
  },
];

export const DEFAULT_ADDRESSES: DeliveryAddress[] = [
  {
    id: 'addr-1',
    label: 'Home',
    recipientName: 'Saqib Khalil',
    phone: '03070786804',
    street: 'Sector F-7/2, Street 14',
    buildingOrApt: 'House 42-B, Ground Floor',
    city: 'Islamabad',
    instructions: 'Please ring bell and leave with security guard if unavailable.',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Office',
    recipientName: 'Saqib Khalil (Abixion)',
    phone: '03070786804',
    street: 'Main Blue Area Commercial Zone',
    buildingOrApt: 'Executive Heights, 4th Floor',
    city: 'Islamabad',
    instructions: 'Call upon arrival at reception desk.',
  },
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'cod',
    type: 'cod',
    title: 'Cash on Delivery (COD)',
    subtitle: 'Pay with cash or rider QR scan upon receiving food',
    isDefault: true,
  },
  {
    id: 'easypaisa',
    type: 'easypaisa',
    title: 'Easypaisa Mobile Wallet',
    subtitle: 'Instant payment via 03070786804 account',
  },
  {
    id: 'jazzcash',
    type: 'jazzcash',
    title: 'JazzCash Wallet',
    subtitle: 'Direct pin authorization on your mobile',
  },
  {
    id: 'card',
    type: 'card',
    title: 'Credit / Debit Card (Visa / Mastercard)',
    subtitle: 'Secure 256-bit encrypted card gateway',
    details: '•••• •••• •••• 4242',
  },
];

export const INITIAL_ACTIVE_ORDER: Order = {
  id: 'ord-98214',
  orderNumber: 'FG-98214',
  createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  items: [
    {
      cartItemId: 'init-c1',
      food: FOOD_ITEMS[0],
      quantity: 1,
      selectedSize: 'Standard Double Patty',
      selectedSpice: 'Medium Zest',
      selectedAddons: [
        { groupId: 'extras', optionName: 'Extra Cheddar Cheese Slice', price: 90 },
        { groupId: 'extras', optionName: 'Add Crinkle Cut Fries & Drink', price: 280 },
      ],
      itemTotalPrice: 1220,
    },
    {
      cartItemId: 'init-c2',
      food: FOOD_ITEMS[3],
      quantity: 1,
      selectedSize: 'Classic Wrapped (Saj Bread)',
      selectedSpice: 'Mild',
      selectedAddons: [
        { groupId: 'shawarma-extras', optionName: 'Extra Toum Garlic Sauce', price: 50 },
      ],
      itemTotalPrice: 640,
    },
  ],
  subtotal: 1860,
  deliveryFee: 150,
  tax: 93,
  discount: 372,
  couponCode: 'WELCOME20',
  total: 1731,
  status: 'out_for_delivery',
  estimatedDeliveryTime: '12-18 mins',
  deliveryAddress: DEFAULT_ADDRESSES[0],
  paymentMethod: PAYMENT_METHODS[0],
  rider: {
    name: 'Rashid Khan',
    phone: '03070786804',
    vehicle: 'Honda 125 (LEZ-7781)',
    rating: 4.9,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  },
  trackingSteps: [
    {
      status: 'confirmed',
      title: 'Order Confirmed',
      description: 'Kitchen has received your order and payment is verified.',
      timestamp: '10:30 AM',
      completed: true,
    },
    {
      status: 'preparing',
      title: 'Food Being Prepared',
      description: 'Chef is grilling fresh patties & baking the order.',
      timestamp: '10:34 AM',
      completed: true,
    },
    {
      status: 'rider_assigned',
      title: 'Rider Assigned',
      description: 'Rashid Khan picked up thermal bag and arrived at restaurant.',
      timestamp: '10:42 AM',
      completed: true,
    },
    {
      status: 'out_for_delivery',
      title: 'Out for Delivery',
      description: 'Rider is on the way to your location (2.4 km away).',
      timestamp: '10:48 AM',
      completed: true,
    },
    {
      status: 'delivered',
      title: 'Delivered',
      description: 'Enjoy your hot meal! Please rate your experience.',
      timestamp: 'Est. 11:05 AM',
      completed: false,
    },
  ],
};
