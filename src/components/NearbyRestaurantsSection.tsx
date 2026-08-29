import React, { useState } from 'react';
import {
  MapPin,
  Crosshair,
  Star,
  Clock,
  Bike,
  ShieldCheck,
  Flame,
  Search,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Filter,
  Download,
  Utensils,
  Navigation,
  Compass,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import {
  getEstimatedDeliveryTime,
  calculateDeliveryFee,
  GOOGLE_PLAY_CUSTOMER_APP_URL,
} from '../data/restaurantsData';
import { RestaurantBranch } from '../types/restaurant';

type RestaurantFilterTab = 'all' | 'pizza' | 'burger' | 'chicken' | 'shawarma';

export const NearbyRestaurantsSection: React.FC = () => {
  const {
    userLocation,
    nearbyRestaurants,
    openRestaurantModal,
    requestUserLocation,
    isDetectingLocation,
    setIsLocationPickerOpen,
    locationPermissionState,
  } = useFoodGo();

  const [activeTab, setActiveTab] = useState<RestaurantFilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter restaurants based on active category tab & search query
  const filteredRestaurants = nearbyRestaurants.filter((rest) => {
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const nameMatch = rest.name.toLowerCase().includes(q);
      const tagMatch = rest.cuisineTags.some((t) => t.toLowerCase().includes(q));
      const areaMatch = rest.areaName.toLowerCase().includes(q);
      if (!nameMatch && !tagMatch && !areaMatch) return false;
    }

    // Tab match
    if (activeTab === 'pizza') {
      return rest.type === 'pizza_shop' || rest.cuisineTags.includes('Pizza');
    }
    if (activeTab === 'burger') {
      return (
        rest.cuisineTags.includes('Burgers') ||
        rest.signatureCategory === 'Burgers' ||
        rest.type === 'fast_food'
      );
    }
    if (activeTab === 'chicken') {
      return (
        rest.cuisineTags.includes('Fried Chicken') ||
        rest.signatureCategory === 'Fried Chicken'
      );
    }
    if (activeTab === 'shawarma') {
      return (
        rest.cuisineTags.includes('Shawarma') ||
        rest.signatureCategory === 'Shawarma'
      );
    }
    return true;
  });

  return (
    <section
      id="nearby-restaurants-section"
      className="py-12 bg-white border-b border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Header & Customer Location Detection Control */}
        <div className="bg-stone-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
          {/* Subtle glow background */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-red-600/30 border border-red-500/40 text-red-400 text-xs font-black uppercase px-3 py-1 rounded-full tracking-wider">
                <Compass className="w-3.5 h-3.5 animate-spin" />
                <span>Live Location-Based Delivery</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
                Nearby Restaurants & Pizza Shops
              </h2>
              <p className="text-xs sm:text-sm text-stone-300">
                Sorted by distance from your current location for the fastest delivery & freshest meals.
              </p>
            </div>

            {/* Location Pill & GPS Detection Actions */}
            <div className="bg-stone-800/90 border border-stone-700/80 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center gap-3.5 shrink-0 shadow-lg">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 text-red-400 border border-red-500/30 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] text-stone-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <span>Delivering To</span>
                    {userLocation.isLiveGps ? (
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-1.5 py-0.2 rounded font-black">
                        GPS Active
                      </span>
                    ) : (
                      <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 px-1.5 py-0.2 rounded font-bold">
                        Manual Pin
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-black text-white truncate max-w-xs">
                    {userLocation.areaName}, {userLocation.city}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1 sm:pt-0 sm:border-l sm:border-stone-700 sm:pl-3">
                <button
                  id="btn-detect-gps-nearby"
                  onClick={requestUserLocation}
                  disabled={isDetectingLocation}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  title="Detect my current location with GPS"
                >
                  <Crosshair className={`w-3.5 h-3.5 ${isDetectingLocation ? 'animate-spin' : ''}`} />
                  <span>{isDetectingLocation ? 'Locating...' : 'Auto GPS'}</span>
                </button>
                <button
                  id="btn-change-city-nearby"
                  onClick={() => setIsLocationPickerOpen(true)}
                  className="bg-stone-700 hover:bg-stone-600 text-stone-200 hover:text-white font-bold text-xs px-3 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  Change City
                </button>
              </div>
            </div>
          </div>

          {/* Quick Notice if GPS was denied or prompt */}
          {locationPermissionState === 'denied' && (
            <div className="mt-4 pt-4 border-t border-stone-800 flex items-center justify-between gap-2 text-xs text-amber-300">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>
                  Showing restaurants in <strong>{userLocation.city}</strong>. Click "Change City" or enable browser location to pinpoint your exact street.
                </span>
              </div>
              <button
                onClick={() => setIsLocationPickerOpen(true)}
                className="underline font-bold hover:text-white shrink-0 cursor-pointer"
              >
                Select Area
              </button>
            </div>
          )}
        </div>

        {/* Filter Tabs & Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: '🌟 All Nearby', count: nearbyRestaurants.length },
              {
                id: 'pizza',
                label: '🍕 Pizza Shops',
                count: nearbyRestaurants.filter((r) => r.type === 'pizza_shop' || r.cuisineTags.includes('Pizza')).length,
              },
              {
                id: 'burger',
                label: '🍔 Burgers & Grills',
                count: nearbyRestaurants.filter((r) => r.cuisineTags.includes('Burgers')).length,
              },
              {
                id: 'chicken',
                label: '🍗 Fried Chicken',
                count: nearbyRestaurants.filter((r) => r.cuisineTags.includes('Fried Chicken')).length,
              },
              {
                id: 'shawarma',
                label: '🌯 Shawarma & Grills',
                count: nearbyRestaurants.filter((r) => r.cuisineTags.includes('Shawarma')).length,
              },
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as RestaurantFilterTab)}
                  className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border ${
                    isSelected
                      ? 'bg-stone-900 text-white border-stone-900 shadow-md ring-2 ring-stone-900/20'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border-stone-200'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                      isSelected ? 'bg-amber-400 text-stone-950' : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search shops or cuisines..."
              className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-full text-xs placeholder-stone-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all"
            />
          </div>
        </div>

        {/* Restaurants Grid (Closest First) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((rest) => {
            const eta = getEstimatedDeliveryTime(rest.distanceKm);
            const deliveryFee = calculateDeliveryFee(
              rest.baseDeliveryFee,
              rest.distanceKm,
              0,
              rest.freeDeliveryThreshold
            );

            return (
              <div
                key={rest.id}
                id={`restaurant-card-${rest.id}`}
                onClick={() => openRestaurantModal(rest)}
                className="group bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1"
              >
                {/* Card Image Banner */}
                <div className="relative h-44 sm:h-48 overflow-hidden bg-stone-900 shrink-0">
                  <img
                    src={rest.image}
                    alt={rest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />

                  {/* Top Left: Business Type Pill */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
                    <span
                      className={`text-[10px] font-black text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-md ${
                        rest.type === 'pizza_shop'
                          ? 'bg-red-600'
                          : 'bg-amber-600'
                      }`}
                    >
                      {rest.type === 'pizza_shop' ? '🍕 Pizza Shop' : '🍴 Restaurant'}
                    </span>
                    {rest.specialDeals && (
                      <span className="text-[10px] font-bold bg-amber-400 text-stone-950 px-2 py-0.5 rounded-full shadow-md flex items-center gap-1">
                        <Flame className="w-3 h-3 fill-stone-950" />
                        <span>Deal Available</span>
                      </span>
                    )}
                  </div>

                  {/* Top Right: Rating */}
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-xl flex items-center gap-1 shadow-md text-xs font-black text-stone-900">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{rest.rating}</span>
                    <span className="text-[10px] text-stone-500 font-semibold">
                      ({rest.reviewCount})
                    </span>
                  </div>

                  {/* Bottom Image Overlay: Distance & Status */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <div className="bg-stone-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg font-bold flex items-center gap-1.5 border border-stone-700">
                      <MapPin className="w-3.5 h-3.5 text-red-500" />
                      <span>{rest.distanceKm} km away</span>
                    </div>

                    <div className="bg-stone-900/90 backdrop-blur-md px-2 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 border border-stone-700">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>{rest.isOpen ? 'Open Now' : 'Closed'}</span>
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div>
                      <h3 className="font-extrabold text-lg text-stone-900 group-hover:text-red-600 transition-colors leading-tight">
                        {rest.name}
                      </h3>
                      <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">
                        {rest.tagline}
                      </p>
                    </div>

                    {/* Cuisine Tags */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {rest.cuisineTags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-stone-100 text-stone-700 text-[10px] font-bold px-2 py-0.5 rounded-md"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Info & ETA */}
                  <div className="bg-stone-50 rounded-2xl p-3 border border-stone-100 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-stone-700 font-semibold">
                        <Bike className="w-3.5 h-3.5 text-red-600" />
                        <span>Delivery:</span>
                      </div>
                      <span className="font-bold text-stone-900">
                        {eta.etaString}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-500 text-[11px]">Delivery Fee:</span>
                      <span className="font-bold text-emerald-600">
                        {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
                      </span>
                    </div>

                    <div className="text-[11px] text-stone-500 truncate flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                      <span>Branch: {rest.areaName}, {rest.city}</span>
                    </div>
                  </div>

                  {/* Card Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openRestaurantModal(rest);
                    }}
                    className="w-full bg-stone-900 group-hover:bg-red-600 text-white font-bold text-xs py-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>View Menu & Order</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredRestaurants.length === 0 && (
          <div className="text-center py-12 bg-stone-50 rounded-3xl border border-stone-200 p-8 space-y-3">
            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
              <Utensils className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-stone-900">
              No matching restaurants found in this category
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Try switching your category tab or changing your delivery city.
            </p>
            <button
              onClick={() => {
                setActiveTab('all');
                setSearchQuery('');
              }}
              className="bg-stone-900 text-white text-xs font-bold px-4 py-2 rounded-xl hover:bg-stone-800 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Google Play Customer App Banner (Official Link) */}
        <div className="bg-gradient-to-r from-red-600 via-red-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center shrink-0 shadow-inner">
              <Download className="w-7 h-7 text-white animate-bounce" />
            </div>
            <div className="space-y-1">
              <span className="bg-white/20 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-md tracking-wider">
                Official Google Play Store App
              </span>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                Download Food Go Customer App
              </h3>
              <p className="text-xs sm:text-sm text-red-100 max-w-xl">
                Get real-time live GPS rider tracking, exclusive 50% vouchers, and lightning 1-tap ordering.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              id="google-play-customer-app-btn-nearby"
              href={GOOGLE_PLAY_CUSTOMER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-stone-100 text-stone-950 font-black text-sm px-6 py-3.5 rounded-2xl shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2.5 group cursor-pointer"
            >
              <span className="text-xl">▶</span>
              <div className="text-left">
                <div className="text-[10px] text-stone-500 font-bold leading-none">GET IT ON</div>
                <div className="text-xs font-black leading-tight mt-0.5">Google Play Store</div>
              </div>
              <ExternalLink className="w-4 h-4 text-stone-400 group-hover:text-stone-950 transition-colors ml-1" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
