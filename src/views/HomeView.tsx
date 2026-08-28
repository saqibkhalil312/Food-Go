import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { MenuImageSlider } from '../components/MenuImageSlider';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { FoodCard } from '../components/FoodCard';
import { SpecialOffersBanner } from '../components/SpecialOffersBanner';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { AppDownloadSection } from '../components/AppDownloadSection';
import { useFoodGo } from '../context/FoodGoContext';
import { Flame, Sparkles, ArrowRight, TrendingUp } from 'lucide-react';

export const HomeView: React.FC = () => {
  const { menuItems, setActivePage, selectedCategory, setSelectedCategory } = useFoodGo();

  // Featured and Bestseller items
  const popularItems = menuItems.filter((i) => i.isPopular);
  const featuredItems = menuItems.filter((i) => i.isFeatured);

  return (
    <div className="space-y-0">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Automatic Featured 5-Image Specials Slider (1.7s Interval) */}
      <section className="py-8 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <MenuImageSlider />
        </div>
      </section>

      {/* 3. Food Categories Carousel */}
      <CategoryCarousel />

      {/* 4. Bestselling & Popular Dishes */}
      <section className="py-12 bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600 uppercase tracking-wider bg-red-50 px-2.5 py-1 rounded-md mb-2">
                <Flame className="w-3.5 h-3.5 fill-red-600 text-red-600" />
                Crowd Favorites
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                Best-Selling Dishes
              </h2>
              <p className="text-stone-600 text-sm mt-1">
                The most ordered fast-food delights loved by our Food Go community.
              </p>
            </div>

            <button
              onClick={() => setActivePage('menu')}
              className="text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 flex items-center gap-1 shrink-0 self-start sm:self-auto"
            >
              <span>Explore All Dishes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Food Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularItems.slice(0, 4).map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>

        </div>
      </section>

      {/* 4. Special Offers & Signature Showcases Banner (Using the other generated food pictures) */}
      <SpecialOffersBanner />

      {/* 5. Featured Chef Specials */}
      <section className="py-12 bg-stone-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-amber-600 uppercase tracking-wider bg-amber-100 px-2.5 py-1 rounded-md">
                Handcrafted Specials
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-2">
                Featured Gourmet Meals
              </h2>
            </div>
            <button
              onClick={() => setActivePage('menu')}
              className="text-xs sm:text-sm font-bold text-stone-900 hover:text-red-600 underline"
            >
              See All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. How Food Go Works Section */}
      <HowItWorksSection />

      {/* 7. Customer Reviews & Testimonials */}
      <TestimonialsSection />

      {/* 8. Mobile App Download Promo */}
      <AppDownloadSection />
    </div>
  );
};
