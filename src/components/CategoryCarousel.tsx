import React from 'react';
import { CATEGORIES } from '../data/mockData';
import { useFoodGo } from '../context/FoodGoContext';
import { FoodCategory } from '../types/food';

export const CategoryCarousel: React.FC = () => {
  const { selectedCategory, setSelectedCategory, setActivePage } = useFoodGo();

  const handleSelect = (categoryName: FoodCategory | 'All') => {
    setSelectedCategory(categoryName);
  };

  return (
    <section className="py-8 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
              Explore Menu
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              Popular Food Categories
            </h2>
          </div>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setActivePage('menu');
            }}
            className="text-sm font-bold text-red-600 hover:text-red-700 underline"
          >
            View All ({CATEGORIES.length})
          </button>
        </div>

        {/* Scrollable Categories Row */}
        <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 scrollbar-none snap-x">
          {/* 'All' button */}
          <button
            id="cat-all-btn"
            onClick={() => handleSelect('All')}
            className={`flex-shrink-0 snap-start flex flex-col items-center justify-center p-3.5 rounded-2xl min-w-[85px] border transition-all ${
              selectedCategory === 'All'
                ? 'bg-stone-900 text-white border-stone-900 shadow-md scale-105'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <span className="text-2xl mb-1">🍽️</span>
            <span className="text-xs font-bold whitespace-nowrap">All Items</span>
            <span className="text-[10px] opacity-70 mt-0.5">Full Menu</span>
          </button>

          {/* 10 food categories */}
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                id={`cat-${cat.name.toLowerCase().replace(/\s+/g, '-')}-btn`}
                onClick={() => handleSelect(cat.name)}
                className={`flex-shrink-0 snap-start flex flex-col items-center justify-center p-3.5 rounded-2xl min-w-[95px] border transition-all ${
                  isSelected
                    ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20 scale-105'
                    : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100 hover:border-stone-300'
                }`}
              >
                <span className="text-2xl mb-1">{cat.icon}</span>
                <span className="text-xs font-bold whitespace-nowrap">{cat.name}</span>
                <span className={`text-[10px] mt-0.5 ${isSelected ? 'text-red-100' : 'text-stone-600'}`}>
                  {cat.count} Dishes
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
