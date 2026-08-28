import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, Flame, Star, ShoppingBag, Sparkles, ArrowRight } from 'lucide-react';
import { MENU_SLIDER_ITEMS, SliderSlide } from '../data/mockData';
import { useFoodGo } from '../context/FoodGoContext';

interface MenuImageSliderProps {
  onSelectCategory?: (category: any) => void;
}

export const MenuImageSlider: React.FC<MenuImageSliderProps> = ({ onSelectCategory }) => {
  const { addToCart, setSelectedCategory, setActivePage } = useFoodGo();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const SLIDE_DURATION_MS = 1700; // 1.7 seconds requested by user

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % MENU_SLIDER_ITEMS.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + MENU_SLIDER_ITEMS.length) % MENU_SLIDER_ITEMS.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Automatic slide transition every 1.7 seconds
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, SLIDE_DURATION_MS);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused]);

  const currentSlide: SliderSlide = MENU_SLIDER_ITEMS[currentIndex];

  const handleOrderSlide = (slide: SliderSlide) => {
    if (onSelectCategory) {
      onSelectCategory(slide.category);
    } else {
      setSelectedCategory(slide.category);
    }
    setActivePage('menu');
  };

  return (
    <div
      className="relative rounded-3xl overflow-hidden shadow-2xl bg-stone-900 border-2 border-stone-800 mb-8 select-none group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* 1.7s Auto Slider Header Pill / Badge */}
      <div className="absolute top-4 left-4 z-30 flex items-center gap-2">
        <div className="bg-stone-900/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-black px-3 py-1.5 rounded-full flex items-center gap-2 shadow-lg">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="text-amber-400">Featured Specials</span>
          <span className="text-stone-400 font-normal">•</span>
          <span className="text-stone-300 font-mono text-[10px]">1.7s Auto-Slide</span>
        </div>

        {/* Play / Pause indicator */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="w-8 h-8 rounded-full bg-stone-900/80 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-stone-800 transition-colors cursor-pointer shadow-md"
          title={isPaused ? 'Resume 1.7s Auto Play' : 'Pause Slider'}
        >
          {isPaused ? <Play className="w-3.5 h-3.5 text-emerald-400 ml-0.5" /> : <Pause className="w-3.5 h-3.5 text-stone-300" />}
        </button>
      </div>

      {/* Slide Counter (e.g., 01 / 05) */}
      <div className="absolute top-4 right-4 z-30 bg-stone-900/80 backdrop-blur-md border border-white/20 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
        <span className="text-amber-400 font-extrabold">{String(currentIndex + 1).padStart(2, '0')}</span>
        <span className="text-stone-500">/</span>
        <span className="text-stone-300">{String(MENU_SLIDER_ITEMS.length).padStart(2, '0')}</span>
      </div>

      {/* Main Image Viewport with Animated Transitions */}
      <div className="relative w-full h-80 sm:h-96 md:h-[420px] overflow-hidden bg-stone-950">
        {MENU_SLIDER_ITEMS.map((slide, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-105 pointer-events-none z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {/* High Contrast Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-transparent to-transparent hidden sm:block" />
            </div>
          );
        })}

        {/* Slide Content Caption Overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-20 p-5 sm:p-8 text-white flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-xl space-y-2">
            
            {/* Category & Offer Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className={`${currentSlide.badgeColor} text-white text-[11px] font-black px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-md`}>
                {currentSlide.badge}
              </span>
              <span className="bg-stone-800/90 text-stone-200 border border-stone-700 text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                {currentSlide.category}
              </span>
              <div className="flex items-center gap-1 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-md text-[11px] font-black">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span>{currentSlide.rating}</span>
              </div>
            </div>

            {/* Title & Description */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight drop-shadow-md">
              {currentSlide.title}
            </h2>
            <p className="text-xs sm:text-sm text-stone-300 line-clamp-2 max-w-lg drop-shadow-xs">
              {currentSlide.subtitle}
            </p>

            {/* Pricing Section */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
                Rs. {currentSlide.price}
              </span>
              <span className="text-xs sm:text-sm text-stone-400 line-through font-mono">
                Rs. {currentSlide.originalPrice}
              </span>
              <span className="text-[11px] font-extrabold text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                Save Rs. {currentSlide.originalPrice - currentSlide.price}
              </span>
            </div>
          </div>

          {/* Action CTA Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => handleOrderSlide(currentSlide)}
              className="w-full sm:w-auto bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold px-6 py-3 rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 text-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Explore {currentSlide.category}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Manual Previous / Next Arrow Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-stone-900/70 hover:bg-stone-900 border border-white/20 text-white flex items-center justify-center transition-all opacity-70 hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-stone-900/70 hover:bg-stone-900 border border-white/20 text-white flex items-center justify-center transition-all opacity-70 hover:opacity-100 hover:scale-110 shadow-lg cursor-pointer"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Progress Bar & Thumbnail Indicators */}
      <div className="bg-stone-950 px-4 py-3 border-t border-stone-800">
        
        {/* 1.7s Active Progress Bar Indicator */}
        <div className="w-full bg-stone-800 h-1 rounded-full overflow-hidden mb-3">
          <div
            key={currentIndex}
            className={`h-full bg-gradient-to-r from-red-600 via-amber-500 to-emerald-400 ${
              isPaused ? 'w-full opacity-60' : 'w-full animate-[progress_1.7s_linear]'
            }`}
            style={{
              animationDuration: `${SLIDE_DURATION_MS}ms`,
            }}
          />
        </div>

        {/* Thumbnail Selectors (Auto responsive for all slides) */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-2.5">
          {MENU_SLIDER_ITEMS.map((item, idx) => {
            const isSelected = idx === currentIndex;
            return (
              <button
                key={item.id}
                onClick={() => goToSlide(idx)}
                className={`flex items-center gap-1.5 sm:gap-2 p-1 sm:p-2 rounded-xl transition-all text-left cursor-pointer border ${
                  isSelected
                    ? 'bg-stone-800 border-amber-500/80 shadow-md ring-2 ring-amber-500/20'
                    : 'bg-stone-900/50 border-stone-800 hover:bg-stone-800/60 opacity-60 hover:opacity-100'
                }`}
              >
                {/* Micro Thumbnail */}
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg overflow-hidden shrink-0 border border-stone-700 bg-stone-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="hidden sm:block min-w-0 flex-1">
                  <div className="text-[10px] font-bold text-white truncate leading-tight">
                    {item.title}
                  </div>
                  <div className="text-[9px] text-amber-400 font-mono font-bold">
                    Rs. {item.price}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
