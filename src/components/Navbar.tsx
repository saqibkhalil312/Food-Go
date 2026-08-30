import React, { useState } from 'react';
import {
  ShoppingBag,
  Heart,
  User,
  Search,
  MapPin,
  Phone,
  Flame,
  Menu as MenuIcon,
  X,
  Clock,
  ShieldCheck,
  Bike,
  LayoutDashboard,
  UtensilsCrossed,
  Crosshair,
  Smartphone,
  ChevronDown,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { BUSINESS_INFO, CATEGORIES, foodGoLogo } from '../data/mockData';
import { GOOGLE_PLAY_CUSTOMER_APP_URL } from '../data/restaurantsData';
import { PageView } from '../types/food';

export const Navbar: React.FC = () => {
  const {
    activePage,
    setActivePage,
    cart,
    setIsCartOpen,
    favorites,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedAddress,
    userLocation,
    setIsLocationPickerOpen,
    requestUserLocation,
    isDetectingLocation,
  } = useFoodGo();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const handleNavClick = (page: PageView) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-stone-900 text-stone-200 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <Flame className="w-3.5 h-3.5 animate-pulse" />
              HOT DEAL: Use code <strong className="text-white underline">FOODGO50</strong> for 50% OFF!
            </span>
            <span className="flex items-center gap-1 text-stone-400">
              <Clock className="w-3.5 h-3.5" /> Average Delivery: 15-25 Mins
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={GOOGLE_PLAY_CUSTOMER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-bold transition-colors"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Download Customer App (Google Play)</span>
            </a>
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-red-500" />
              <span>Order Hotline: {BUSINESS_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-3 sm:gap-6">
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left focus:outline-hidden group cursor-pointer"
          >
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-2xl overflow-hidden shadow-md shadow-red-500/20 group-hover:scale-105 transition-transform border border-amber-500/20 bg-white p-0.5 shrink-0">
              <img
                src={foodGoLogo}
                alt="Food Go Logo"
                className="w-full h-full object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-2xl tracking-tight text-stone-900 group-hover:text-red-600 transition-colors">
                  Food<span className="text-red-600">Go</span>
                </span>
                <span className="bg-gradient-to-r from-red-600 to-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shadow-xs">
                  Express
                </span>
              </div>
              <p className="text-[10px] text-stone-600 font-medium hidden sm:block">
                Delicious Food, Delivered Fast
              </p>
            </div>
          </button>

          {/* Delivery Location Pill (Desktop Interactive) */}
          <button
            id="navbar-location-pill"
            onClick={() => setIsLocationPickerOpen(true)}
            className="hidden lg:flex items-center gap-2.5 bg-stone-100 hover:bg-stone-200/80 px-3.5 py-1.5 rounded-full border border-stone-200/80 text-xs text-stone-700 cursor-pointer transition-all max-w-xs truncate group text-left"
            title="Click to select city or auto-detect GPS location"
          >
            <div className="w-7 h-7 rounded-full bg-red-600/10 text-red-600 flex items-center justify-center shrink-0 group-hover:bg-red-600 group-hover:text-white transition-colors">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <div className="truncate">
              <div className="flex items-center gap-1 font-bold text-stone-900 leading-tight">
                <span className="truncate">Deliver to: {userLocation.city}</span>
                {userLocation.isLiveGps ? (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
                ) : (
                  <ChevronDown className="w-3 h-3 text-stone-400 group-hover:text-stone-700 shrink-0" />
                )}
              </div>
              <span className="text-stone-500 text-[11px] truncate block">
                {userLocation.areaName}
              </span>
            </div>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 text-stone-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="global-food-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activePage !== 'home' && activePage !== 'menu') {
                    setActivePage('menu');
                  }
                }}
                onFocus={() => setShowSearchDropdown(true)}
                onBlur={() => setTimeout(() => setShowSearchDropdown(false), 250)}
                placeholder="Search burgers, pizzas, shawarma, fried chicken..."
                className="w-full pl-9 pr-4 py-2 bg-stone-100 border border-stone-200 rounded-full text-sm placeholder-stone-600 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-600 hover:text-stone-900 text-xs bg-stone-200 rounded-full w-4 h-4 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick search suggestions popup */}
            {showSearchDropdown && !searchQuery && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-stone-200 p-3 z-50">
                <div className="text-[11px] font-bold text-stone-600 uppercase tracking-wider mb-2 px-1">
                  Popular Cravings
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.slice(0, 6).map((cat) => (
                    <button
                      key={cat.name}
                      onMouseDown={() => {
                        setSelectedCategory(cat.name);
                        setActivePage('menu');
                      }}
                      className="px-2.5 py-1 bg-stone-100 hover:bg-red-50 hover:text-red-700 text-xs font-medium text-stone-700 rounded-lg transition-colors flex items-center gap-1"
                    >
                      <span>{cat.icon}</span> {cat.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Navigation Links / Views Switcher */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-semibold">
            <button
              id="nav-home-btn"
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activePage === 'home'
                  ? 'text-red-600 bg-red-50'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              Home
            </button>
            <button
              id="nav-menu-btn"
              onClick={() => handleNavClick('menu')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activePage === 'menu'
                  ? 'text-red-600 bg-red-50'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              Menu & Food
            </button>
            <button
              id="nav-tracking-btn"
              onClick={() => handleNavClick('tracking')}
              className={`px-3 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                activePage === 'tracking'
                  ? 'text-red-600 bg-red-50'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Live Tracking
            </button>

            {/* Portal Switchers */}
            <div className="h-4 w-px bg-stone-200 mx-1" />
            <button
              id="nav-admin-btn"
              onClick={() => handleNavClick('admin')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${
                activePage === 'admin'
                  ? 'text-purple-700 bg-purple-100 font-bold'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
              title="Admin Portal"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              Admin
            </button>
            <button
              id="nav-rider-btn"
              onClick={() => handleNavClick('rider')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 ${
                activePage === 'rider'
                  ? 'text-amber-700 bg-amber-100 font-bold'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
              title="Rider Delivery Partner Panel"
            >
              <Bike className="w-3.5 h-3.5" />
              Rider
            </button>
          </nav>

          {/* Action Buttons: Hotline, Favorites, Profile, Get App */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Hotline Call Pill */}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="hidden xl:flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 px-3 py-1.5 rounded-full text-xs font-bold transition-colors"
              title="Call Order Hotline"
            >
              <Phone className="w-3.5 h-3.5 text-red-600" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>

            {/* Favorites Icon */}
            <button
              id="nav-favorites-btn"
              onClick={() => handleNavClick('profile')}
              className="p-2 text-stone-700 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors relative hidden sm:flex items-center justify-center"
              title="Saved Favorites"
            >
              <Heart className="w-5 h-5" />
              {favorites.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </button>

            {/* User Profile */}
            <button
              id="nav-profile-btn"
              onClick={() => handleNavClick('profile')}
              className={`p-2 rounded-full transition-colors flex items-center justify-center ${
                activePage === 'profile'
                  ? 'bg-red-600 text-white'
                  : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
              }`}
              title="User Account"
            >
              <User className="w-5 h-5" />
            </button>

            {/* Download Customer App CTA */}
            <a
              id="nav-get-app-btn"
              href={GOOGLE_PLAY_CUSTOMER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-3.5 py-2 rounded-full font-bold shadow-md shadow-red-600/20 active:scale-95 transition-all text-xs cursor-pointer"
            >
              <Smartphone className="w-4 h-4 text-amber-300" />
              <span className="font-bold">Get App</span>
            </a>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-700 hover:text-stone-900 rounded-lg lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-6 shadow-xl animate-in slide-in-from-top-2">
          {/* Mobile search */}
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-stone-600 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes, burgers, pizza..."
              className="w-full pl-9 pr-4 py-2 bg-stone-100 border border-stone-200 rounded-xl text-sm placeholder-stone-600"
            />
          </div>

          <div className="space-y-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full text-left px-3 py-2.5 rounded-xl font-semibold text-sm ${
                activePage === 'home' ? 'bg-red-50 text-red-600' : 'text-stone-800'
              }`}
            >
              🏠 Home
            </button>
            <button
              onClick={() => handleNavClick('menu')}
              className={`w-full text-left px-3 py-2.5 rounded-xl font-semibold text-sm ${
                activePage === 'menu' ? 'bg-red-50 text-red-600' : 'text-stone-800'
              }`}
            >
              🍔 All Menu & Categories
            </button>
            <button
              onClick={() => handleNavClick('tracking')}
              className={`w-full text-left px-3 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-between ${
                activePage === 'tracking' ? 'bg-red-50 text-red-600' : 'text-stone-800'
              }`}
            >
              <span>🛵 Live Order Tracking</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </button>
            <button
              onClick={() => handleNavClick('profile')}
              className={`w-full text-left px-3 py-2.5 rounded-xl font-semibold text-sm ${
                activePage === 'profile' ? 'bg-red-50 text-red-600' : 'text-stone-800'
              }`}
            >
              👤 My Account & Saved Addresses
            </button>

            <div className="pt-2 border-t border-stone-100 my-2">
              <div className="text-[11px] font-bold text-stone-600 uppercase px-3 mb-1">
                Portals & Management
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => handleNavClick('admin')}
                  className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                    activePage === 'admin'
                      ? 'bg-purple-100 border-purple-300 text-purple-800'
                      : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4 text-purple-600" />
                  Admin Dashboard
                </button>
                <button
                  onClick={() => handleNavClick('rider')}
                  className={`p-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                    activePage === 'rider'
                      ? 'bg-amber-100 border-amber-300 text-amber-800'
                      : 'bg-stone-50 border-stone-200 text-stone-700'
                  }`}
                >
                  <Bike className="w-4 h-4 text-amber-600" />
                  Rider Panel
                </button>
              </div>
            </div>

            {/* Quick Phone Call CTA */}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="mt-3 w-full flex items-center justify-center gap-2 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" /> Call Food Go: {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
