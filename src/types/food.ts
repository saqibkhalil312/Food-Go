export type FoodCategory =
  | 'Burgers'
  | 'Pizza'
  | 'Fried Chicken'
  | 'Shawarma'
  | 'Sandwiches'
  | 'Fries'
  | 'Pasta'
  | 'Wraps'
  | 'Desserts'
  | 'Beverages';

export interface FoodCustomizationOption {
  name: string;
  price: number;
}

export interface FoodAddonGroup {
  id: string;
  title: string;
  required?: boolean;
  type: 'single' | 'multiple';
  options: FoodCustomizationOption[];
}

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  description: string;
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  calories?: number;
  isPopular?: boolean;
  isFeatured?: boolean;
  isSpicy?: boolean;
  isVegetarian?: boolean;
  image: string;
  addonGroups?: FoodAddonGroup[];
}

export interface SelectedAddon {
  groupId: string;
  optionName: string;
  price: number;
}

export interface CartItem {
  cartItemId: string;
  food: FoodItem;
  quantity: number;
  selectedSize?: string;
  selectedSpice?: string;
  selectedAddons: SelectedAddon[];
  specialInstructions?: string;
  itemTotalPrice: number;
}

export type OrderStatus =
  | 'confirmed'
  | 'preparing'
  | 'rider_assigned'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export interface DeliveryAddress {
  id: string;
  label: 'Home' | 'Office' | 'Other';
  recipientName: string;
  phone: string;
  street: string;
  buildingOrApt?: string;
  city: string;
  instructions?: string;
  isDefault?: boolean;
}

export interface PaymentMethod {
  id: string;
  type: 'cod' | 'card' | 'easypaisa' | 'jazzcash';
  title: string;
  subtitle: string;
  details?: string;
  isDefault?: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  couponCode?: string;
  total: number;
  status: OrderStatus;
  estimatedDeliveryTime: string;
  deliveryAddress: DeliveryAddress;
  paymentMethod: PaymentMethod;
  rider?: {
    name: string;
    phone: string;
    vehicle: string;
    rating: number;
    avatar: string;
  };
  trackingSteps: {
    status: OrderStatus;
    title: string;
    description: string;
    timestamp: string;
    completed: boolean;
  }[];
}

export interface Coupon {
  code: string;
  discountPercent?: number;
  discountAmount?: number;
  minOrder: number;
  description: string;
  expiryDate: string;
}

export interface Testimonial {
  id: string;
  userName: string;
  userCity: string;
  rating: number;
  comment: string;
  avatar: string;
  favoriteDish: string;
  date: string;
}

export type PageView =
  | 'home'
  | 'menu'
  | 'checkout'
  | 'tracking'
  | 'profile'
  | 'admin'
  | 'rider';
