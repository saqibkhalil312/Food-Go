import React from 'react';
import {
  X,
  MapPin,
  Clock,
  Bike,
  Star,
  Phone,
  ShieldCheck,
  Flame,
  Check,
  ChevronRight,
  Download,
  UtensilsCrossed,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import {
  getEstimatedDeliveryTime,
  calculateDeliveryFee,
  GOOGLE_PLAY_CUSTOMER_APP_URL,
} from '../data/restaurantsData';
import { FoodCard } from './FoodCard';

export const RestaurantDetailModal: React.FC = () => {
  const {
    selectedRestaurantModal,
    closeRestaurantModal,
    userLocation,
    menuItems,
    setActivePage,
    setSelectedCategory,
    showToast,
  } = useFoodGo();

  if (!selectedRestaurantModal) return null;

  const rest = selectedRestaurantModal;
  const eta = getEstimatedDeliveryTime(rest.distanceKm);
  const deliveryFee = calculateDeliveryFee(
    rest.baseDeliveryFee,
    rest.distanceKm,
    0,
    rest.freeDeliveryThreshold
  );

  // Filter matching dishes from food items for this restaurant
  const matchingDishes = menuItems.filter((dish) => {
    if (rest.type === 'pizza_shop') {
      return dish.category === 'Pizza' || dish.category === 'Sandwiches';
    }
    if (dish.category === rest.signatureCategory) return true;
    return rest.cuisineTags.some(
      (tag) => tag.toLowerCase() === dish.category.toLowerCase()
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/80 backdrop-blur-sm animate-fadeIn">
      <div
        id="restaurant-detail-modal"
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Modal Top Banner with Image */}
        <div className="relative h-48 sm:h-56 bg-stone-900 overflow-hidden shrink-0">
          <img
            src={rest.image}
            alt={rest.name}
            className="w-full h-full object-cover object-center opacity-85"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={closeRestaurantModal}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors shadow-lg cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Type Badge & Distance Pill */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <span className="bg-red-600 text-white font-black text-[11px] px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              {rest.type === 'pizza_shop' ? '🍕 Official Pizza Shop' : '🍴 Premium Restaurant'}
            </span>
            <span className="bg-white/95 backdrop-blur-md text-stone-900 font-extrabold text-xs px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-red-600" />
              <span>{rest.distanceKm} km away from you</span>
            </span>
          </div>

          {/* Business Title & Status Overlay */}
          <div className="absolute bottom-4 left-4 right-4 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                {rest.name}
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 font-medium">
                {rest.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 bg-amber-400 text-stone-950 px-2.5 py-1 rounded-xl text-xs font-black shadow-md">
                <Star className="w-3.5 h-3.5 fill-stone-950" />
                <span>{rest.rating}</span>
                <span className="text-[10px] font-semibold text-stone-800">
                  ({rest.reviewCount})
                </span>
              </div>
              <div className="bg-emerald-500/90 text-white px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>{rest.isOpen ? 'Open Now' : 'Closed'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 bg-stone-50">
          
          {/* Key Metrics Bar (Delivery, ETA, Min Order) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs text-stone-600 font-medium">
                <Bike className="w-4 h-4 text-red-600" />
                <span>Delivery ETA</span>
              </div>
              <div className="text-sm font-extrabold text-stone-900 mt-1">
                {eta.etaString}
              </div>
              <div className="text-[10px] text-emerald-600 font-bold">
                {rest.distanceKm < 3 ? '⚡ Ultra Fast Delivery' : 'Standard Delivery'}
              </div>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs text-stone-600 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Delivery Fee</span>
              </div>
              <div className="text-sm font-extrabold text-stone-900 mt-1">
                {deliveryFee === 0 ? (
                  <span className="text-emerald-600">FREE</span>
                ) : (
                  `Rs. ${deliveryFee}`
                )}
              </div>
              <div className="text-[10px] text-stone-600">
                Free on Rs. {rest.freeDeliveryThreshold}+
              </div>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs text-stone-600 font-medium">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Opening Hours</span>
              </div>
              <div className="text-xs font-bold text-stone-900 mt-1 truncate">
                {rest.openingHours}
              </div>
              <div className="text-[10px] text-stone-600">Daily Service</div>
            </div>

            <div className="bg-white p-3 rounded-2xl border border-stone-200 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs text-stone-600 font-medium">
                <Phone className="w-4 h-4 text-purple-600" />
                <span>Branch Hotline</span>
              </div>
              <a
                href={`tel:${rest.phone}`}
                className="text-xs font-bold text-red-600 hover:underline mt-1 block truncate"
              >
                {rest.phone}
              </a>
              <div className="text-[10px] text-stone-600">Live Support</div>
            </div>
          </div>

          {/* Location & Delivery Coverage Info */}
          <div className="bg-white p-4 rounded-2xl border border-stone-200 shadow-xs space-y-2">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-stone-900">
                    {rest.address}
                  </div>
                  <div className="text-xs text-stone-600 mt-0.5">
                    Branch Sector: <strong>{rest.areaName}, {rest.city}</strong> (Calculated{' '}
                    <strong>{rest.distanceKm} km</strong> from your current location: {userLocation.areaName})
                  </div>
                </div>
              </div>

              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-emerald-200 shrink-0">
                ✓ Delivers to your location
              </span>
            </div>

            {rest.specialDeals && (
              <div className="mt-3 p-3 bg-gradient-to-r from-red-600 to-amber-500 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs">
                <Flame className="w-4 h-4 shrink-0 fill-white" />
                <span>SPECIAL DEAL: {rest.specialDeals}</span>
              </div>
            )}
          </div>

          {/* Official Google Play App Banner */}
          <div className="bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 text-white p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md border border-stone-800">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                <Download className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-white">
                  Order faster with Food Go Customer App
                </h4>
                <p className="text-xs text-stone-300">
                  Track rider GPS in real-time & get 50% discount vouchers on Google Play.
                </p>
              </div>
            </div>
            <a
              href={GOOGLE_PLAY_CUSTOMER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-2 shrink-0"
            >
              <span>Download Customer App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Dishes & Menu Available from this Branch */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-base font-extrabold text-stone-900">
                  {rest.type === 'pizza_shop' ? 'Freshly Baked Pizzas & Specialties' : 'Available Menu Items'}
                </h3>
                <p className="text-xs text-stone-600">
                  Select dishes to view details and ordering options
                </p>
              </div>
              <button
                onClick={() => {
                  closeRestaurantModal();
                  if (rest.type === 'pizza_shop') {
                    setSelectedCategory('Pizza');
                  }
                  setActivePage('menu');
                }}
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 cursor-pointer"
              >
                <span>Full Menu</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {matchingDishes.slice(0, 4).map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-stone-200 flex items-center justify-between gap-3">
          <div className="text-xs text-stone-600 hidden sm:block">
            Minimum Order: <strong>Rs. {rest.minOrder}</strong> • Free Delivery on{' '}
            <strong>Rs. {rest.freeDeliveryThreshold}+</strong>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={closeRestaurantModal}
              className="px-4 py-2 text-xs font-bold text-stone-700 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                closeRestaurantModal();
                if (rest.type === 'pizza_shop') {
                  setSelectedCategory('Pizza');
                }
                setActivePage('menu');
                showToast(`Opened menu for ${rest.name}`, 'info');
              }}
              className="flex-1 sm:flex-none bg-stone-900 hover:bg-red-600 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Explore All Dishes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
