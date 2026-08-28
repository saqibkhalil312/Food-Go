import React from 'react';
import { Heart, Star, Clock, Plus, Flame } from 'lucide-react';
import { FoodItem } from '../types/food';
import { useFoodGo } from '../context/FoodGoContext';

interface FoodCardProps {
  food: FoodItem;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food }) => {
  const { toggleFavorite, isFavorite, openCustomizer, quickOrderDish } = useFoodGo();
  const favorite = isFavorite(food.id);

  return (
    <div
      id={`food-card-${food.id}`}
      className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
    >
      {/* Image & Badges Container */}
      <div className="relative h-48 sm:h-52 w-full bg-stone-100 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Subtle Dark Overlay at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-transparent to-transparent pointer-events-none" />

        {/* Discount / Offer Badge */}
        {food.discountBadge && (
          <div className="absolute top-3 left-3 bg-red-600 text-white font-extrabold text-[11px] px-2.5 py-1 rounded-full shadow-md uppercase tracking-wider flex items-center gap-1">
            <Flame className="w-3 h-3 fill-white" />
            {food.discountBadge}
          </div>
        )}

        {/* Favorite Heart Button */}
        <button
          id={`fav-btn-${food.id}`}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(food.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-transform active:scale-90 shadow-md ${
            favorite
              ? 'bg-red-50 text-red-600'
              : 'bg-white/80 text-stone-700 hover:bg-white hover:text-red-600'
          }`}
          title={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-red-600 text-red-600' : ''}`} />
        </button>

        {/* Delivery Time Pill */}
        <div className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1">
          <Clock className="w-3 h-3 text-amber-400" />
          <span>{food.deliveryTime}</span>
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md text-stone-900 text-xs font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span>{food.rating}</span>
          <span className="text-[10px] text-stone-600">({food.reviewCount})</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-red-600 font-bold mb-1">
            <span>{food.category}</span>
            {food.calories && (
              <span className="text-stone-600 text-[11px] font-medium">
                {food.calories} kcal
              </span>
            )}
          </div>

          <h3 className="font-bold text-base sm:text-lg text-stone-900 line-clamp-1 group-hover:text-red-600 transition-colors">
            {food.name}
          </h3>

          <p className="text-xs text-stone-600 line-clamp-2 mt-1 leading-relaxed">
            {food.description}
          </p>
        </div>

        {/* Price & Action Row */}
        <div className="pt-4 mt-3 border-t border-stone-100 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg sm:text-xl font-extrabold text-stone-900">
                Rs. {food.price}
              </span>
              {food.originalPrice && (
                <span className="text-xs text-stone-600 line-through">
                  Rs. {food.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[10px] text-stone-600 block">Fresh & hot prep</span>
          </div>

          <div className="flex items-center gap-1.5">
            {food.addonGroups && food.addonGroups.length > 0 ? (
              <button
                id={`customize-btn-${food.id}`}
                onClick={() => openCustomizer(food)}
                className="bg-stone-900 hover:bg-black text-white text-xs font-bold px-3 py-2 rounded-xl transition-all shadow-xs flex items-center gap-1"
              >
                <span>Customize</span>
              </button>
            ) : (
              <button
                id={`add-btn-${food.id}`}
                onClick={() => quickOrderDish(food)}
                className="bg-red-600 hover:bg-red-700 text-white p-2 sm:px-3 sm:py-2 rounded-xl font-bold text-xs transition-all shadow-md shadow-red-600/20 active:scale-95 flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
