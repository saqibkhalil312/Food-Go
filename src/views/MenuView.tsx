import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, Sparkles, Flame, Tag } from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { CATEGORIES } from '../data/mockData';
import { FoodCard } from '../components/FoodCard';
import { MenuImageSlider } from '../components/MenuImageSlider';
import { FoodCategory } from '../types/food';

export const MenuView: React.FC = () => {
  const {
    menuItems,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useFoodGo();

  const [sortBy, setSortBy] = useState<'default' | 'price-low' | 'price-high' | 'rating'>('default');
  const [filterDealsOnly, setFilterDealsOnly] = useState(false);

  // Filter items
  const filteredItems = menuItems.filter((item) => {
    // Category match
    if (selectedCategory !== 'All' && item.category !== selectedCategory) {
      return false;
    }

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchCat = item.category.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat) return false;
    }

    // Deals filter
    if (filterDealsOnly && !item.discountBadge && !item.originalPrice) {
      return false;
    }

    return true;
  });

  // Sort items
  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="py-8 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Automatic 5-Image Slider (1.7s Duration) */}
        <MenuImageSlider onSelectCategory={(cat) => setSelectedCategory(cat)} />

        {/* Page Title & Search Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-extrabold text-red-600 uppercase tracking-wider bg-red-50 px-3 py-1 rounded-full">
                Full Food Menu
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight mt-2">
                Order Your Favorite Cravings
              </h1>
              <p className="text-stone-600 text-sm mt-1">
                Freshly prepared, seasoned to perfection, and delivered piping hot.
              </p>
            </div>

            {/* Menu Search Box */}
            <div className="w-full md:w-80 relative">
              <Search className="w-4 h-4 text-stone-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food by name..."
                className="w-full pl-10 pr-4 py-3 bg-stone-100 border border-stone-200 rounded-2xl text-sm placeholder-stone-600 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-600 hover:text-stone-900 text-xs"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills (10 Categories) */}
          <div className="mt-6 pt-6 border-t border-stone-100 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'All'
                  ? 'bg-stone-900 text-white shadow-sm'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              🍽️ All Menu ({menuItems.length})
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  selectedCategory === cat.name
                    ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>

          {/* Secondary Sorting & Deals Filter */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setFilterDealsOnly(!filterDealsOnly)}
                className={`px-3 py-1.5 rounded-lg border font-bold flex items-center gap-1 transition-colors ${
                  filterDealsOnly
                    ? 'bg-red-100 border-red-300 text-red-700'
                    : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
                }`}
              >
                <Tag className="w-3.5 h-3.5" />
                <span>Special Offers Only</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-stone-600 font-medium">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 font-medium focus:outline-hidden focus:ring-1 focus:ring-red-500"
              >
                <option value="default">Recommended</option>
                <option value="rating">Highest Rated ⭐</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Food Items Grid */}
        {sortedItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 space-y-3">
            <div className="w-16 h-16 rounded-full bg-stone-100 mx-auto flex items-center justify-center text-3xl">
              🔍
            </div>
            <h3 className="text-lg font-bold text-stone-900">
              No dishes found matching your filter
            </h3>
            <p className="text-xs text-stone-600 max-w-sm mx-auto">
              Try searching for something else, resetting your category, or clearing filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setFilterDealsOnly(false);
              }}
              className="mt-2 bg-stone-900 text-white text-xs font-bold px-4 py-2 rounded-xl"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedItems.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
