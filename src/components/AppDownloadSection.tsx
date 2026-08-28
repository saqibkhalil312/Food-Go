import React from 'react';
import { Smartphone, Download, QrCode, ShieldCheck, Zap, Bell, Check } from 'lucide-react';
import { BUSINESS_INFO, foodGoLogo } from '../data/mockData';

export const AppDownloadSection: React.FC = () => {
  return (
    <section className="py-14 bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 text-white relative overflow-hidden border-b border-stone-800">
      {/* Glow Circles */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5" />
              Download Food Go Mobile App
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Order Food In 3 Taps With Our <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-400">
                Next-Gen Mobile App
              </span>
            </h2>

            <p className="text-stone-300 text-sm sm:text-base max-w-lg mx-auto lg:mx-0">
              Get exclusive app-only 50% discount vouchers, instant real-time live map tracking, rider live chat, and 1-tap reordering on both iOS and Android.
            </p>

            {/* Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-lg mx-auto lg:mx-0 text-left pt-1">
              {[
                'Instant Live GPS Rider Tracking',
                'App-exclusive discount vouchers & coins',
                '1-tap reorder your favorites',
                'Multiple instant payment gateways',
              ].map((feat) => (
                <div key={feat} className="flex items-center gap-2 text-xs text-stone-200">
                  <div className="w-4 h-4 rounded-full bg-red-600/30 border border-red-500 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-red-400" />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* App Store Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-3">
              {/* Apple Store */}
              <button className="bg-stone-800 hover:bg-stone-700 text-white border border-stone-700 px-5 py-2.5 rounded-2xl flex items-center gap-3 transition-all shadow-md">
                <span className="text-2xl"></span>
                <div className="text-left">
                  <div className="text-[10px] text-stone-400 leading-none">Download on the</div>
                  <div className="text-xs font-bold leading-tight mt-0.5">Apple App Store</div>
                </div>
              </button>

              {/* Google Play */}
              <button className="bg-stone-800 hover:bg-stone-700 text-white border border-stone-700 px-5 py-2.5 rounded-2xl flex items-center gap-3 transition-all shadow-md">
                <span className="text-2xl">▶</span>
                <div className="text-left">
                  <div className="text-[10px] text-stone-400 leading-none">GET IT ON</div>
                  <div className="text-xs font-bold leading-tight mt-0.5">Google Play Store</div>
                </div>
              </button>
            </div>
          </div>

          {/* Right: Mock Phone & QR Scan */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="bg-stone-800/80 border border-stone-700 rounded-3xl p-6 shadow-2xl flex items-center gap-5 max-w-sm">
              <div className="relative w-28 h-28 bg-white p-2 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                <QrCode className="w-full h-full text-stone-900" />
                <div className="absolute inset-0 m-auto w-8 h-8 rounded-lg overflow-hidden border border-white shadow-md bg-white">
                  <img
                    src={foodGoLogo}
                    alt="Food Go Icon"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
                  Scan to Install
                </div>
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>Food Go Mobile App</span>
                </h4>
                <p className="text-[11px] text-stone-400 leading-tight">
                  Point camera to scan & download instantly on any phone.
                </p>
                <div className="text-[10px] text-emerald-400 font-semibold pt-1">
                  ✓ Verified & 100% Secure
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
