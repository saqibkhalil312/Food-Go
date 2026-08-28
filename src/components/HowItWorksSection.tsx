import React from 'react';
import { Search, Sliders, ChefHat, Bike, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { foodGoLogo } from '../data/mockData';
import { useFoodGo } from '../context/FoodGoContext';

export const HowItWorksSection: React.FC = () => {
  const { setActivePage } = useFoodGo();

  const steps = [
    {
      step: '01',
      title: 'Browse & Choose',
      description: 'Explore gourmet burgers, pizza, shawarma, crispy chicken, and fresh sides on Food Go.',
      icon: <Search className="w-6 h-6 text-red-600" />,
      color: 'bg-red-50 text-red-600 border-red-200',
    },
    {
      step: '02',
      title: 'Customize Your Order',
      description: 'Pick your patty size, spicy crunch level, extra cheese, fries, and beverage combos.',
      icon: <Sliders className="w-6 h-6 text-amber-600" />,
      color: 'bg-amber-50 text-amber-600 border-amber-200',
    },
    {
      step: '03',
      title: 'Cooked Hot & Fresh',
      description: 'Our certified kitchen partners prepare your meal on demand with 100% Halal fresh ingredients.',
      icon: <ChefHat className="w-6 h-6 text-emerald-600" />,
      color: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    },
    {
      step: '04',
      title: 'Fast Doorstep Delivery',
      description: 'Track your Food Go rider in real time on the live map with 20-25 minute express delivery.',
      icon: <Bike className="w-6 h-6 text-purple-600" />,
      color: 'bg-purple-50 text-purple-600 border-purple-200',
    },
  ];

  return (
    <section className="py-14 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold text-red-600 uppercase tracking-widest bg-red-50 px-3 py-1 rounded-full">
            Simple & Fast Ordering
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-3">
            How Food Go Works
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-2">
            Enjoy your hot fast-food cravings in 4 easy steps from our kitchen to your doorstep.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((s, idx) => (
            <div
              key={s.step}
              className="bg-stone-50 rounded-3xl p-6 border border-stone-200/80 shadow-xs relative flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${s.color}`}>
                    {s.icon}
                  </div>
                  <span className="text-3xl font-black text-stone-300">
                    {s.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-stone-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {s.description}
                </p>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <span className="text-stone-300 text-xl font-bold">→</span>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Highlight Banner with the 3D Food GO Delivery graphic */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-850 to-stone-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-stone-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/20 rounded-full blur-3xl pointer-events-none -mr-16 -mt-16" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
            <div className="lg:col-span-3 flex justify-center">
              <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-3xl bg-white p-2 shadow-2xl border-2 border-amber-400/60 overflow-hidden transform hover:scale-105 transition-transform">
                <img
                  src={foodGoLogo}
                  alt="Food GO Express Delivery Mascot"
                  className="w-full h-full object-cover rounded-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="lg:col-span-6 text-center lg:text-left space-y-2.5">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-amber-500 text-white text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 fill-white" />
                Lightning Speed Express Fleet
              </div>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                Food Go 20-Minute Delivery Guarantee
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-xl">
                Every meal is sealed in temperature-controlled thermal boxes and rushed directly by dedicated Food Go riders with live GPS route optimization.
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-1 text-xs text-stone-300">
                <span className="flex items-center gap-1.5 font-semibold text-emerald-400">
                  <ShieldCheck className="w-4 h-4" /> 100% Fresh & Hot
                </span>
                <span className="flex items-center gap-1.5 font-semibold text-amber-400">
                  <Zap className="w-4 h-4" /> Real-time GPS Tracking
                </span>
              </div>
            </div>

            <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-3">
              <button
                onClick={() => setActivePage('menu')}
                className="w-full bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold px-6 py-3.5 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <span>Order Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActivePage('tracking')}
                className="w-full bg-stone-800 hover:bg-stone-700 text-white border border-stone-700 font-bold px-6 py-3 rounded-2xl transition-colors text-xs text-center cursor-pointer"
              >
                Track Live Order
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
