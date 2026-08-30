import React from 'react';
import { Tag, Sparkles, Flame, ArrowRight, Copy, Check } from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { PROMO_COUPONS } from '../data/mockData';

import pizzaImage from '../assets/images/artisan_pizza_feast_1787939291690.jpg';
import chickenImage from '../assets/images/crispy_fried_chicken_1787939309248.jpg';
import shawarmaImage from '../assets/images/gourmet_shawarma_wrap_1787939326215.jpg';

export const SpecialOffersBanner: React.FC = () => {
  const { setActivePage, setSelectedCategory, showToast } = useFoodGo();
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const handleCopyCode = (code: string) => {
    try {
      navigator.clipboard.writeText(code);
    } catch {
      // ignore
    }
    setCopiedCode(code);
    showToast(`Voucher code "${code}" copied! Use on Food Go App`, 'success');
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <section className="py-12 bg-stone-100/70 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider bg-red-100 px-2.5 py-1 rounded-md mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Special Deals & Combos
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Hot Deals & Discount Offers
            </h2>
            <p className="text-stone-600 text-sm mt-1">
              Save big on your favorite fast food with our daily promo vouchers and combos.
            </p>
          </div>

          <button
            onClick={() => setActivePage('menu')}
            className="text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 flex items-center gap-1 shrink-0 cursor-pointer"
          >
            <span>View Full Menu</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Featured Signature Category Showcase Banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Showcase 1: Pizza */}
          <div className="relative rounded-3xl overflow-hidden shadow-md bg-stone-900 group flex flex-col justify-end h-72">
            <img
              src={pizzaImage}
              alt="Artisan Wood-Fired Pepperoni Pizza"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
            
            <div className="relative p-5 text-white z-10">
              <span className="bg-amber-400 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                Bestseller 🍕
              </span>
              <h3 className="text-xl font-bold text-white mt-1.5 leading-tight">
                Artisan Wood-Fired Pizza Feast
              </h3>
              <p className="text-xs text-stone-300 line-clamp-2 mt-1">
                Hand-stretched sourdough with 100% whole mozzarella and hot pepperoni.
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-amber-400 font-extrabold text-sm">From Rs. 1450</span>
                <button
                  onClick={() => {
                    setSelectedCategory('Pizza');
                    setActivePage('menu');
                  }}
                  className="bg-white hover:bg-stone-100 text-stone-950 text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Explore Pizza
                </button>
              </div>
            </div>
          </div>

          {/* Showcase 2: Fried Chicken */}
          <div className="relative rounded-3xl overflow-hidden shadow-md bg-stone-900 group flex flex-col justify-end h-72">
            <img
              src={chickenImage}
              alt="Golden Crunchy Fried Chicken Bucket"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
            
            <div className="relative p-5 text-white z-10">
              <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                Crispy Deal 🍗
              </span>
              <h3 className="text-xl font-bold text-white mt-1.5 leading-tight">
                Golden Crunchy Chicken Bucket
              </h3>
              <p className="text-xs text-stone-300 line-clamp-2 mt-1">
                Tender bone-in pieces fried golden with savory garlic mayo dip & buns.
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-amber-400 font-extrabold text-sm">6 Pcs @ Rs. 1290</span>
                <button
                  onClick={() => {
                    setSelectedCategory('Fried Chicken');
                    setActivePage('menu');
                  }}
                  className="bg-white hover:bg-stone-100 text-stone-950 text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Explore Chicken
                </button>
              </div>
            </div>
          </div>

          {/* Showcase 3: Shawarma */}
          <div className="relative rounded-3xl overflow-hidden shadow-md bg-stone-900 group flex flex-col justify-end h-72">
            <img
              src={shawarmaImage}
              alt="Authentic Beirut Spiced Shawarma"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
            
            <div className="relative p-5 text-white z-10">
              <span className="bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                Authentic 🌯
              </span>
              <h3 className="text-xl font-bold text-white mt-1.5 leading-tight">
                Beirut Spiced Shawarma Platter
              </h3>
              <p className="text-xs text-stone-300 line-clamp-2 mt-1">
                Roasted spiced chicken in saj bread with creamy toum garlic sauce.
              </p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-amber-400 font-extrabold text-sm">Only Rs. 590</span>
                <button
                  onClick={() => {
                    setSelectedCategory('Shawarma');
                    setActivePage('menu');
                  }}
                  className="bg-white hover:bg-stone-100 text-stone-950 text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  Explore Shawarma
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Promo Coupons Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROMO_COUPONS.map((coupon) => (
            <div
              key={coupon.code}
              className="bg-white rounded-2xl p-4 border border-dashed border-red-300 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-extrabold text-sm text-stone-900 bg-red-50 text-red-700 px-2 py-0.5 rounded-md">
                    {coupon.code}
                  </span>
                  <Tag className="w-4 h-4 text-red-500" />
                </div>
                <p className="text-xs text-stone-600 font-medium">
                  {coupon.description}
                </p>
              </div>

              <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[11px] text-stone-600">
                  Min: Rs. {coupon.minOrder}
                </span>
                <button
                  onClick={() => handleCopyCode(coupon.code)}
                  className="bg-stone-900 hover:bg-black text-white text-xs font-bold px-2.5 py-1 rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                >
                  {copiedCode === coupon.code ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> Copy Code
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
