import React from 'react';
import {
  UtensilsCrossed,
  Phone,
  Mail,
  Building,
  MapPin,
  Clock,
  ShieldCheck,
  Heart,
} from 'lucide-react';
import { BUSINESS_INFO, CATEGORIES, foodGoLogo } from '../data/mockData';
import { useFoodGo } from '../context/FoodGoContext';
import { FoodCategory } from '../types/food';

export const Footer: React.FC = () => {
  const { setActivePage, setSelectedCategory } = useFoodGo();

  return (
    <footer className="bg-stone-950 text-stone-300 pt-14 pb-20 lg:pb-12 border-t border-stone-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-stone-800">
          
          {/* Col 1: Brand & Company Info (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-lg border border-stone-700 bg-white p-0.5 shrink-0">
                <img
                  src={foodGoLogo}
                  alt="Food Go Logo"
                  className="w-full h-full object-cover rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-2xl font-black text-white tracking-tight">
                  Food<span className="text-red-500">Go</span>
                </span>
                <span className="block text-[10px] text-stone-400 font-medium">
                  {BUSINESS_INFO.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-400 leading-relaxed">
              <strong>{BUSINESS_INFO.brandName}</strong> is a high-speed, online fast-food delivery platform dedicated to bringing gourmet burgers, stone-baked pizzas, spicy fried chicken, and fresh platters straight to your table in record time.
            </p>

            <div className="pt-1 text-xs text-stone-400 space-y-1">
              <div className="flex items-center gap-2">
                <Building className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="text-stone-300 font-semibold">
                  A Project of {BUSINESS_INFO.company}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>24 Hours Daily Express Delivery</span>
              </div>
            </div>
          </div>

          {/* Col 2: Fast Food Categories (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Popular Menu
            </h4>
            <ul className="space-y-1.5 text-xs text-stone-400">
              {CATEGORIES.slice(0, 7).map((cat) => (
                <li key={cat.name}>
                  <button
                    onClick={() => {
                      setSelectedCategory(cat.name as FoodCategory);
                      setActivePage('menu');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name} ({cat.count})</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Navigation (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => {
                    setActivePage('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Home Page
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('menu');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Full Menu & Deals
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('tracking');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Live Order Tracker
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('profile');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  My Account & Orders
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('admin');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-purple-400 transition-colors"
                >
                  Admin Management
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActivePage('rider');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-amber-400 transition-colors"
                >
                  Rider Partner Panel
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Official Contact & Support (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">
              Contact & Hotline
            </h4>
            
            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex items-center gap-2.5 bg-stone-900 hover:bg-stone-800 p-2.5 rounded-xl border border-stone-800 text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-red-600/20 text-red-500 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-stone-400">Customer Helpline:</div>
                  <div className="font-bold text-sm text-amber-400">{BUSINESS_INFO.phone}</div>
                </div>
              </a>

              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="flex items-center gap-2.5 bg-stone-900 hover:bg-stone-800 p-2.5 rounded-xl border border-stone-800 text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <div className="text-[10px] text-stone-400">Official Inquiries:</div>
                  <div className="font-semibold text-xs text-stone-200 truncate">
                    {BUSINESS_INFO.email}
                  </div>
                </div>
              </a>

              <div className="pt-2">
                <a
                  href="https://play.google.com/store/apps/details?id=com.worldpacklogistics.customerapp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-md w-full justify-center"
                >
                  <span>Download Customer App (Google Play)</span>
                </a>
              </div>

              <div className="flex items-start gap-2 text-stone-400 pt-1 text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.company}, Islamabad / Lahore Express Hubs</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <div>
            © {new Date().getFullYear()} <strong>{BUSINESS_INFO.brandName}</strong>. All rights reserved. Registered under <strong>{BUSINESS_INFO.company}</strong>.
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:text-stone-400 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-stone-400 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-stone-400 cursor-pointer">Halal Food Compliance</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
