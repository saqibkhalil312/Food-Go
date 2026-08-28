import React from 'react';
import { ArrowRight, Flame, Clock, ShieldCheck, Star, Search, Sparkles, PhoneCall } from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { BUSINESS_INFO, foodGoLogo } from '../data/mockData';
import heroImage from '../assets/images/hero_burger_combo_1787939275050.jpg';

export const HeroSection: React.FC = () => {
  const { setActivePage, searchQuery, setSearchQuery, setSelectedCategory } = useFoodGo();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActivePage('menu');
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/60 via-stone-50 to-white pt-6 pb-12 lg:pt-10 lg:pb-16 border-b border-stone-200/70">
      {/* Subtle Background Glow Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & Search */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top pill badge with Food Go Mascot Avatar */}
            <div className="inline-flex items-center gap-2.5 bg-white border border-red-200 text-red-700 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-xs">
              <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 border border-amber-400 bg-white">
                <img
                  src={foodGoLogo}
                  alt="Food GO"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-extrabold text-red-700">Food Go Express</span>
              <span className="text-stone-400">•</span>
              <span className="text-stone-850 font-bold">20-25 Mins Doorstep Delivery</span>
            </div>

            {/* Main Headline with high-contrast sharp typography */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-stone-950 tracking-tight leading-[1.15]">
                Delicious Food, <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-600 to-amber-600 font-black">
                  Delivered Fast.
                </span>
              </h1>
            </div>

            {/* Supporting Text - Dark, High-Contrast and Sharp */}
            <p className="text-stone-800 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Craving juicy double smash burgers, sizzling artisanal pizzas, crispy fried chicken, or authentic Lebanese shawarma? <strong className="text-stone-950 font-black">Food Go</strong> delivers fresh, piping hot fast food straight to your door with real-time GPS tracking.
            </p>

            {/* Food Search & Quick Category Buttons */}
            <div className="max-w-lg mx-auto lg:mx-0">
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-lg border border-stone-300">
                <div className="flex-1 flex items-center pl-3 gap-2">
                  <Search className="w-5 h-5 text-stone-800" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search your favorite fast food..."
                    className="w-full py-2.5 text-sm text-stone-950 font-medium placeholder-stone-500 bg-transparent focus:outline-hidden"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold text-sm px-5 py-3 rounded-xl transition-all shadow-md shadow-red-600/20 active:scale-95 flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <span>Search</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Quick tags */}
              <div className="flex items-center justify-center lg:justify-start gap-2 mt-3 text-xs text-stone-700 flex-wrap">
                <span className="font-bold text-stone-900">Quick Picks:</span>
                {['Burgers', 'Pizza', 'Fried Chicken', 'Shawarma'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSelectedCategory(tag as any);
                      setActivePage('menu');
                    }}
                    className="bg-stone-200 hover:bg-stone-300 text-stone-900 font-bold px-3 py-1 rounded-lg transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                id="hero-order-now-btn"
                onClick={() => setActivePage('menu')}
                className="w-full sm:w-auto bg-stone-950 hover:bg-black text-white font-black px-8 py-3.5 rounded-xl shadow-lg transition-transform active:scale-95 flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-5 h-5 text-amber-400" />
              </button>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full sm:w-auto bg-white hover:bg-stone-100 text-stone-950 border border-stone-300 font-bold px-6 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-base shadow-xs cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-red-600" />
                <span>Call Hotline: {BUSINESS_INFO.phone}</span>
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-stone-300 max-w-lg mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-stone-950">20-25 Mins</div>
                  <div className="text-[11px] text-stone-700 font-semibold">Lightning Fast</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-800 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-black text-stone-950">100% Fresh</div>
                  <div className="text-[11px] text-stone-700 font-semibold">Halal Certified</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-800 shrink-0">
                  <Star className="w-4 h-4 fill-red-600 text-red-600" />
                </div>
                <div>
                  <div className="text-xs font-black text-stone-950">4.9 / 5.0</div>
                  <div className="text-[11px] text-stone-700 font-semibold">10k+ Reviews</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual & Floating Badges */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            <div className="relative max-w-md sm:max-w-lg w-full">
              {/* Main Visual: Gourmet Burger Combo */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-stone-900 group">
                <img
                  src={heroImage}
                  alt="Food Go Signature Double Smash Burger with Golden Fries"
                  className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between">
                  <div>
                    <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider">
                      Chef Special
                    </span>
                    <h2 className="font-bold text-lg text-white mt-1">
                      Grand Double Smash Burger Combo
                    </h2>
                    <p className="text-xs text-stone-300">
                      With melted cheddar & golden fries
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage('menu')}
                    className="bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs px-3 py-2 rounded-xl transition-colors shrink-0 shadow-md cursor-pointer"
                  >
                    Order Now
                  </button>
                </div>
              </div>

              {/* Floating Badge 1: Hot Deal */}
              <div className="absolute -top-3 -left-3 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-stone-100 flex items-center gap-3 animate-bounce duration-1000 z-10">
                <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center font-black text-sm shadow-md shadow-red-500/30">
                  50%
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-900">Grand Deal</div>
                  <div className="text-[11px] text-red-600 font-bold">Code: FOODGO50</div>
                </div>
              </div>

              {/* Floating Badge 2: Real-time Tracker with mascot badge */}
              <div className="absolute -bottom-3 -right-3 bg-stone-900 text-white p-3 rounded-2xl shadow-xl border border-stone-800 flex items-center gap-3 z-10">
                <div className="w-9 h-9 rounded-xl overflow-hidden bg-white p-0.5 shrink-0 border border-amber-400">
                  <img
                    src={foodGoLogo}
                    alt="Food GO"
                    className="w-full h-full object-cover rounded-lg"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold flex items-center gap-1.5">
                    <span>Live GPS Tracking</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                  </div>
                  <div className="text-[10px] text-stone-400">Rider on way • 20 Mins</div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
