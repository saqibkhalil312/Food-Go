import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  PageView,
  FoodItem,
  CartItem,
  Order,
  OrderStatus,
  FoodCategory,
  Coupon,
  DeliveryAddress,
  PaymentMethod,
} from '../types/food';
import { RestaurantBranch, UserLocation } from '../types/restaurant';
import {
  FOOD_ITEMS,
  PROMO_COUPONS,
  DEFAULT_ADDRESSES,
  PAYMENT_METHODS,
  INITIAL_ACTIVE_ORDER,
  BUSINESS_INFO,
} from '../data/mockData';
import {
  RESTAURANTS_DATABASE,
  CITY_PRESETS,
  calculateDistanceKm,
} from '../data/restaurantsData';
import confetti from 'canvas-confetti';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

interface FoodGoContextType {
  // Navigation
  activePage: PageView;
  setActivePage: (page: PageView) => void;
  selectedCategory: FoodCategory | 'All';
  setSelectedCategory: (cat: FoodCategory | 'All') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Customizer modal
  customizingItem: FoodItem | null;
  openCustomizer: (item: FoodItem) => void;
  closeCustomizer: () => void;

  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (item: CartItem) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, newQty: number) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartDeliveryFee: number;
  cartTax: number;
  cartDiscount: number;
  cartTotal: number;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;

  // Favorites
  favorites: string[];
  toggleFavorite: (foodId: string) => void;
  isFavorite: (foodId: string) => boolean;

  // Location & Nearby Restaurants
  userLocation: UserLocation;
  setUserLocation: (loc: UserLocation) => void;
  locationPermissionState: 'prompt' | 'granted' | 'denied' | 'locating';
  isDetectingLocation: boolean;
  requestUserLocation: () => Promise<boolean>;
  selectManualCity: (cityName: string, areaName?: string, coords?: { lat: number; lng: number }) => void;
  isLocationPickerOpen: boolean;
  setIsLocationPickerOpen: (open: boolean) => void;
  nearbyRestaurants: (RestaurantBranch & { distanceKm: number })[];
  selectedRestaurantModal: (RestaurantBranch & { distanceKm: number }) | null;
  openRestaurantModal: (rest: RestaurantBranch & { distanceKm: number }) => void;
  closeRestaurantModal: () => void;

  // Orders & Checkout
  orders: Order[];
  activeTrackedOrder: Order | null;
  setActiveTrackedOrder: (order: Order | null) => void;
  selectedAddress: DeliveryAddress;
  setSelectedAddress: (addr: DeliveryAddress) => void;
  savedAddresses: DeliveryAddress[];
  addSavedAddress: (addr: DeliveryAddress) => void;
  selectedPaymentMethod: PaymentMethod;
  setSelectedPaymentMethod: (pm: PaymentMethod) => void;
  placeOrder: (notes?: string) => Order;
  advanceOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  
  // Admin & Rider State
  menuItems: FoodItem[];
  toggleItemAvailability: (id: string) => void;
  addNewMenuItem: (item: FoodItem) => void;
  isRiderOnline: boolean;
  setIsRiderOnline: (online: boolean) => void;
  riderEarningsToday: number;
  riderCompletedOrders: number;
  acceptRiderDelivery: (orderId: string) => void;

  // Toast
  toasts: Toast[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  removeToast: (id: string) => void;

  // Quick helper
  quickOrderDish: (item: FoodItem) => void;
}

const FoodGoContext = createContext<FoodGoContextType | undefined>(undefined);

export const FoodGoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [customizingItem, setCustomizingItem] = useState<FoodItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Customer Location & Nearby State
  const [userLocation, setUserLocation] = useState<UserLocation>(() => {
    try {
      const saved = localStorage.getItem('foodgo_user_location');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    // Default location: Islamabad F-7 / Blue Area
    return {
      lat: 33.7215,
      lng: 73.0551,
      city: 'Islamabad',
      areaName: 'F-7 Markaz / Jinnah Super',
      isLiveGps: false,
      formattedAddress: 'F-7 Markaz, Islamabad, Pakistan',
    };
  });

  const [locationPermissionState, setLocationPermissionState] = useState<'prompt' | 'granted' | 'denied' | 'locating'>('prompt');
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [isLocationPickerOpen, setIsLocationPickerOpen] = useState(false);
  const [selectedRestaurantModal, setSelectedRestaurantModal] = useState<(RestaurantBranch & { distanceKm: number }) | null>(null);

  // Request Customer Location from browser GPS
  const requestUserLocation = async (): Promise<boolean> => {
    if (!('geolocation' in navigator)) {
      showToast('Geolocation is not supported by your browser.', 'warning');
      setLocationPermissionState('denied');
      return false;
    }

    setIsDetectingLocation(true);
    setLocationPermissionState('locating');

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          
          // Determine closest city from coordinates
          let closestCity = CITY_PRESETS[0].cityName;
          let minCityDist = 999999;
          CITY_PRESETS.forEach((preset) => {
            const dist = calculateDistanceKm(latitude, longitude, preset.coords.lat, preset.coords.lng);
            if (dist < minCityDist) {
              minCityDist = dist;
              closestCity = preset.cityName;
            }
          });

          const newLocation: UserLocation = {
            lat: latitude,
            lng: longitude,
            city: closestCity,
            areaName: `Current GPS Location (${latitude.toFixed(3)}, ${longitude.toFixed(3)})`,
            isLiveGps: true,
            formattedAddress: `GPS Location (${closestCity})`,
          };

          setUserLocation(newLocation);
          setLocationPermissionState('granted');
          setIsDetectingLocation(false);
          try {
            localStorage.setItem('foodgo_user_location', JSON.stringify(newLocation));
          } catch {
            // ignore
          }

          // Update default delivery address with detected location
          setSelectedAddress((prev) => ({
            ...prev,
            city: closestCity,
            street: 'Live GPS Pinpoint',
            label: 'Current Location',
          }));

          showToast(`Location detected! Found nearby restaurants in ${closestCity}`, 'success');
          resolve(true);
        },
        (error) => {
          console.warn('Geolocation access error/denied:', error);
          setIsDetectingLocation(false);
          setLocationPermissionState('denied');
          showToast('GPS access was not granted. You can select your city manually anytime.', 'info');
          resolve(false);
        },
        { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
      );
    });
  };

  // Attempt initial gentle geolocation detection on mount
  useEffect(() => {
    // If not already live GPS, check permission or attempt
    if (!userLocation.isLiveGps && 'permissions' in navigator) {
      navigator.permissions?.query({ name: 'geolocation' as PermissionName }).then((result) => {
        if (result.state === 'granted') {
          requestUserLocation();
        } else if (result.state === 'denied') {
          setLocationPermissionState('denied');
        } else {
          setLocationPermissionState('prompt');
        }
      }).catch(() => {
        // fallback
      });
    }
  }, []);

  // Manual city / area selector
  const selectManualCity = (
    cityName: string,
    areaName?: string,
    coords?: { lat: number; lng: number }
  ) => {
    const preset = CITY_PRESETS.find((c) => c.cityName.toLowerCase() === cityName.toLowerCase()) || CITY_PRESETS[0];
    const finalCoords = coords || preset.coords;
    const finalArea = areaName || preset.defaultArea;

    const newLoc: UserLocation = {
      lat: finalCoords.lat,
      lng: finalCoords.lng,
      city: preset.cityName,
      areaName: finalArea,
      isLiveGps: false,
      formattedAddress: `${finalArea}, ${preset.cityName}`,
    };

    setUserLocation(newLoc);
    setLocationPermissionState('granted');
    try {
      localStorage.setItem('foodgo_user_location', JSON.stringify(newLoc));
    } catch {
      // ignore
    }

    setSelectedAddress((prev) => ({
      ...prev,
      city: preset.cityName,
      street: finalArea,
      label: `${preset.cityName} Address`,
    }));

    showToast(`Location updated to ${finalArea}, ${preset.cityName}`, 'success');
    setIsLocationPickerOpen(false);
  };

  // Compute nearby restaurants and pizza shops sorted strictly by distance to userLocation
  const nearbyRestaurants = RESTAURANTS_DATABASE.map((rest) => {
    const dist = calculateDistanceKm(
      userLocation.lat,
      userLocation.lng,
      rest.coords.lat,
      rest.coords.lng
    );
    return {
      ...rest,
      distanceKm: dist,
    };
  }).sort((a, b) => a.distanceKm - b.distanceKm);

  const openRestaurantModal = (rest: RestaurantBranch & { distanceKm: number }) => {
    setSelectedRestaurantModal(rest);
  };

  const closeRestaurantModal = () => {
    setSelectedRestaurantModal(null);
  };
  
  // Cart state persisted to localStorage if available
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('foodgo_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);

  // Favorites
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('foodgo_favs');
      return saved ? JSON.parse(saved) : ['food-burger-1', 'food-pizza-1'];
    } catch {
      return ['food-burger-1', 'food-pizza-1'];
    }
  });

  // Addresses & Payment
  const [savedAddresses, setSavedAddresses] = useState<DeliveryAddress[]>(DEFAULT_ADDRESSES);
  const [selectedAddress, setSelectedAddress] = useState<DeliveryAddress>(DEFAULT_ADDRESSES[0]);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>(PAYMENT_METHODS[0]);

  // Orders
  const [orders, setOrders] = useState<Order[]>([INITIAL_ACTIVE_ORDER]);
  const [activeTrackedOrder, setActiveTrackedOrder] = useState<Order | null>(INITIAL_ACTIVE_ORDER);

  // Menu items list for Admin control
  const [menuItems, setMenuItems] = useState<FoodItem[]>(FOOD_ITEMS);

  // Rider state
  const [isRiderOnline, setIsRiderOnline] = useState(true);
  const [riderEarningsToday, setRiderEarningsToday] = useState(1450);
  const [riderCompletedOrders, setRiderCompletedOrders] = useState(4);

  // Toasts
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem('foodgo_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('foodgo_favs', JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const openCustomizer = (item: FoodItem) => {
    setCustomizingItem(item);
  };

  const closeCustomizer = () => {
    setCustomizingItem(null);
  };

  const addToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (i) =>
          i.food.id === newItem.food.id &&
          i.selectedSize === newItem.selectedSize &&
          i.selectedSpice === newItem.selectedSpice &&
          JSON.stringify(i.selectedAddons) === JSON.stringify(newItem.selectedAddons)
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        const current = updated[existingIdx];
        const newQty = current.quantity + newItem.quantity;
        const unitPrice = current.itemTotalPrice / current.quantity;
        updated[existingIdx] = {
          ...current,
          quantity: newQty,
          itemTotalPrice: unitPrice * newQty,
        };
        return updated;
      }
      return [...prev, newItem];
    });

    showToast(`Added "${newItem.food.name}" to cart! 🛒`, 'success');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((i) => i.cartItemId !== cartItemId));
    showToast('Item removed from cart', 'info');
  };

  const updateCartQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => {
        if (item.cartItemId === cartItemId) {
          const unitPrice = item.itemTotalPrice / item.quantity;
          return {
            ...item,
            quantity: newQty,
            itemTotalPrice: unitPrice * newQty,
          };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  // Cart calculations (in Rs.)
  const cartSubtotal = cart.reduce((sum, item) => sum + item.itemTotalPrice, 0);
  const cartDeliveryFee = cartSubtotal > 0 ? (cartSubtotal >= 1500 ? 0 : 150) : 0;
  const cartTax = cartSubtotal > 0 ? Math.round(cartSubtotal * 0.05) : 0; // 5% GST
  
  let cartDiscount = 0;
  if (appliedCoupon && cartSubtotal >= appliedCoupon.minOrder) {
    if (appliedCoupon.discountPercent) {
      cartDiscount = Math.round((cartSubtotal * appliedCoupon.discountPercent) / 100);
      if (appliedCoupon.code === 'FOODGO50' && cartDiscount > 500) {
        cartDiscount = 500;
      }
    } else if (appliedCoupon.discountAmount) {
      cartDiscount = appliedCoupon.discountAmount;
    }
  }

  const cartTotal = Math.max(0, cartSubtotal + cartDeliveryFee + cartTax - cartDiscount);

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    const found = PROMO_COUPONS.find((c) => c.code === cleanCode);
    if (!found) {
      showToast('Invalid coupon code. Try FOODGO50 or WELCOME20', 'error');
      return false;
    }
    if (cartSubtotal < found.minOrder) {
      showToast(`Minimum order amount for ${found.code} is Rs. ${found.minOrder}`, 'warning');
      return false;
    }
    setAppliedCoupon(found);
    showToast(`Coupon ${found.code} applied successfully! 🎉`, 'success');
    return true;
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  };

  const toggleFavorite = (foodId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(foodId);
      if (exists) {
        showToast('Removed from favorites', 'info');
        return prev.filter((id) => id !== foodId);
      } else {
        showToast('Saved to your favorites ❤️', 'success');
        return [...prev, foodId];
      }
    });
  };

  const isFavorite = (foodId: string) => favorites.includes(foodId);

  const addSavedAddress = (addr: DeliveryAddress) => {
    setSavedAddresses((prev) => [...prev, addr]);
    setSelectedAddress(addr);
    showToast('New delivery address saved!', 'success');
  };

  const quickOrderDish = (item: FoodItem) => {
    // If has complex options, open modal; else add directly
    if (item.addonGroups && item.addonGroups.length > 0) {
      openCustomizer(item);
    } else {
      const cartItem: CartItem = {
        cartItemId: 'c-' + Date.now(),
        food: item,
        quantity: 1,
        selectedAddons: [],
        itemTotalPrice: item.price,
      };
      addToCart(cartItem);
    }
  };

  const placeOrder = (notes?: string): Order => {
    const orderNum = 'FG-' + Math.floor(10000 + Math.random() * 90000);
    const newOrder: Order = {
      id: 'ord-' + Date.now(),
      orderNumber: orderNum,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee: cartDeliveryFee,
      tax: cartTax,
      discount: cartDiscount,
      couponCode: appliedCoupon?.code,
      total: cartTotal,
      status: 'confirmed',
      estimatedDeliveryTime: '25-35 mins',
      deliveryAddress: selectedAddress,
      paymentMethod: selectedPaymentMethod,
      rider: {
        name: 'Rashid Khan',
        phone: BUSINESS_INFO.phone,
        vehicle: 'Honda 125 (LEZ-7781)',
        rating: 4.9,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      },
      trackingSteps: [
        {
          status: 'confirmed',
          title: 'Order Confirmed',
          description: 'Food Go kitchen has received your order and started preparations.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          completed: true,
        },
        {
          status: 'preparing',
          title: 'Food Being Prepared',
          description: 'Our master chefs are cooking fresh with premium ingredients.',
          timestamp: 'In a few mins',
          completed: false,
        },
        {
          status: 'rider_assigned',
          title: 'Rider Assigned',
          description: 'Rashid Khan (03070786804) assigned for fast thermal delivery.',
          timestamp: 'Estimated soon',
          completed: false,
        },
        {
          status: 'out_for_delivery',
          title: 'Out for Delivery',
          description: 'Rider is on the road heading to your doorstep.',
          timestamp: 'Upcoming',
          completed: false,
        },
        {
          status: 'delivered',
          title: 'Delivered',
          description: 'Delicious hot meal handed over! Enjoy your meal.',
          timestamp: 'Upcoming',
          completed: false,
        },
      ],
    };

    setOrders((prev) => [newOrder, ...prev]);
    setActiveTrackedOrder(newOrder);
    clearCart();
    setIsCartOpen(false);
    setActivePage('tracking');

    // Confetti effect
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#dc2626', '#f59e0b', '#10b981', '#ffffff'],
      });
    } catch {
      // ignore
    }

    showToast(`Order ${orderNum} placed successfully! 🎉`, 'success');
    return newOrder;
  };

  const advanceOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const statusOrder: OrderStatus[] = [
            'confirmed',
            'preparing',
            'rider_assigned',
            'out_for_delivery',
            'delivered',
          ];
          const targetIdx = statusOrder.indexOf(newStatus);
          
          const updatedSteps = ord.trackingSteps.map((step) => {
            const stepIdx = statusOrder.indexOf(step.status);
            return {
              ...step,
              completed: stepIdx <= targetIdx,
              timestamp: stepIdx === targetIdx ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : step.timestamp,
            };
          });

          const updated = {
            ...ord,
            status: newStatus,
            trackingSteps: updatedSteps,
          };
          if (activeTrackedOrder?.id === orderId) {
            setActiveTrackedOrder(updated);
          }
          return updated;
        }
        return ord;
      })
    );
    showToast(`Order status updated to: ${newStatus.replace('_', ' ').toUpperCase()}`, 'info');
  };

  const toggleItemAvailability = (id: string) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isPopular: !item.isPopular } : item))
    );
    showToast('Menu item availability toggled', 'info');
  };

  const addNewMenuItem = (item: FoodItem) => {
    setMenuItems((prev) => [item, ...prev]);
    showToast(`Added ${item.name} to menu!`, 'success');
  };

  const acceptRiderDelivery = (orderId: string) => {
    advanceOrderStatus(orderId, 'out_for_delivery');
    setRiderEarningsToday((prev) => prev + 250);
    setRiderCompletedOrders((prev) => prev + 1);
    showToast('Delivery order accepted! Route activated on map.', 'success');
  };

  return (
    <FoodGoContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        customizingItem,
        openCustomizer,
        closeCustomizer,
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartSubtotal,
        cartDeliveryFee,
        cartTax,
        cartDiscount,
        cartTotal,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        favorites,
        toggleFavorite,
        isFavorite,
        userLocation,
        setUserLocation,
        locationPermissionState,
        isDetectingLocation,
        requestUserLocation,
        selectManualCity,
        isLocationPickerOpen,
        setIsLocationPickerOpen,
        nearbyRestaurants,
        selectedRestaurantModal,
        openRestaurantModal,
        closeRestaurantModal,
        orders,
        activeTrackedOrder,
        setActiveTrackedOrder,
        selectedAddress,
        setSelectedAddress,
        savedAddresses,
        addSavedAddress,
        selectedPaymentMethod,
        setSelectedPaymentMethod,
        placeOrder,
        advanceOrderStatus,
        menuItems,
        toggleItemAvailability,
        addNewMenuItem,
        isRiderOnline,
        setIsRiderOnline,
        riderEarningsToday,
        riderCompletedOrders,
        acceptRiderDelivery,
        toasts,
        showToast,
        removeToast,
        quickOrderDish,
      }}
    >
      {children}
    </FoodGoContext.Provider>
  );
};

export const useFoodGo = () => {
  const context = useContext(FoodGoContext);
  if (!context) {
    throw new Error('useFoodGo must be used within a FoodGoProvider');
  }
  return context;
};
