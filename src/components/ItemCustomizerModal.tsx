import React, { useState, useEffect } from 'react';
import { X, Check, Flame, Phone, Smartphone, Star, Clock } from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { BUSINESS_INFO } from '../data/mockData';
import { GOOGLE_PLAY_CUSTOMER_APP_URL } from '../data/restaurantsData';
import { SelectedAddon } from '../types/food';

export const ItemCustomizerModal: React.FC = () => {
  const { customizingItem, closeCustomizer } = useFoodGo();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedSpice, setSelectedSpice] = useState<string>('');
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);

  useEffect(() => {
    if (customizingItem) {
      setSelectedAddons([]);

      // Initialize default single selections
      customizingItem.addonGroups?.forEach((group) => {
        if (group.type === 'single' && group.options.length > 0) {
          if (group.id === 'size' || group.id === 'pizza-size') {
            setSelectedSize(group.options[0].name);
          } else if (group.id === 'spice' || group.id === 'flavor') {
            setSelectedSpice(group.options[0].name);
          }
        }
      });
    }
  }, [customizingItem]);

  if (!customizingItem) return null;

  // Calculate estimated item price based on base price, size increment, and add-ons
  const calculateUnitPrice = (): number => {
    let price = customizingItem.price;

    // Add size delta
    customizingItem.addonGroups?.forEach((group) => {
      if (group.type === 'single') {
        const activeName = (group.id === 'size' || group.id === 'pizza-size') ? selectedSize : selectedSpice;
        const opt = group.options.find((o) => o.name === activeName);
        if (opt) price += opt.price;
      }
    });

    // Add selected multiple add-ons
    selectedAddons.forEach((addon) => {
      price += addon.price;
    });

    return price;
  };

  const unitPrice = calculateUnitPrice();

  const handleAddonToggle = (groupId: string, optionName: string, price: number) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.groupId === groupId && a.optionName === optionName);
      if (exists) {
        return prev.filter((a) => !(a.groupId === groupId && a.optionName === optionName));
      } else {
        return [...prev, { groupId, optionName, price }];
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="bg-white w-full max-w-xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] sm:max-h-[88vh] flex flex-col animate-in slide-in-from-bottom-5 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Food Image & Close Button */}
        <div className="relative h-48 sm:h-56 bg-stone-900 shrink-0">
          <img
            src={customizingItem.image}
            alt={customizingItem.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            onClick={closeCustomizer}
            className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-black/50 px-2 py-0.5 rounded-md">
                {customizingItem.category}
              </span>
              <span className="text-xs bg-stone-900/80 px-2 py-0.5 rounded text-amber-300 font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                {customizingItem.rating}
              </span>
              <span className="text-xs bg-stone-900/80 px-2 py-0.5 rounded text-stone-200 font-medium flex items-center gap-1">
                <Clock className="w-3 h-3 text-red-400" />
                {customizingItem.deliveryTime}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              {customizingItem.name}
            </h2>
            <p className="text-xs text-stone-200 line-clamp-1 mt-0.5">
              {customizingItem.description}
            </p>
          </div>
        </div>

        {/* Scrollable Dish Details & Options */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {/* Price & Summary */}
          <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 flex items-center justify-between">
            <div>
              <span className="text-xs text-stone-600 font-semibold block">Estimated Meal Price</span>
              <span className="text-2xl font-black text-stone-900">Rs. {unitPrice}</span>
            </div>
            {customizingItem.calories && (
              <span className="text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                {customizingItem.calories} kcal / serving
              </span>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-stone-500 uppercase tracking-wider">About this dish</h4>
            <p className="text-xs text-stone-700 leading-relaxed">{customizingItem.description}</p>
          </div>

          {/* Customization Options */}
          {customizingItem.addonGroups?.map((group) => (
            <div key={group.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-extrabold text-stone-900 flex items-center gap-1.5">
                  <span>{group.title}</span>
                  {group.required && (
                    <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded">
                      Options
                    </span>
                  )}
                </h4>
                <span className="text-xs text-stone-600">
                  {group.type === 'single' ? 'Pick 1' : 'Optional Extra'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {group.options.map((opt) => {
                  const isSingle = group.type === 'single';
                  const isSelected = isSingle
                    ? (group.id === 'size' || group.id === 'pizza-size' ? selectedSize : selectedSpice) === opt.name
                    : selectedAddons.some((a) => a.groupId === group.id && a.optionName === opt.name);

                  return (
                    <button
                      key={opt.name}
                      type="button"
                      onClick={() => {
                        if (isSingle) {
                          if (group.id === 'size' || group.id === 'pizza-size') {
                            setSelectedSize(opt.name);
                          } else {
                            setSelectedSpice(opt.name);
                          }
                        } else {
                          handleAddonToggle(group.id, opt.name, opt.price);
                        }
                      }}
                      className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                        isSelected
                          ? 'border-red-600 bg-red-50/70 text-stone-900 shadow-xs'
                          : 'border-stone-200 bg-stone-50/50 hover:bg-stone-100 text-stone-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-4 h-4 rounded-${isSingle ? 'full' : 'md'} border flex items-center justify-center ${
                            isSelected ? 'border-red-600 bg-red-600 text-white' : 'border-stone-300 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-xs font-semibold">{opt.name}</span>
                      </div>
                      <span className="text-xs font-bold text-stone-900">
                        {opt.price > 0 ? `+Rs. ${opt.price}` : 'Included'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer: Direct Order Options (Food Go Customer App & Phone Hotline) */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 space-y-3 shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              id="order-via-app-btn"
              href={GOOGLE_PLAY_CUSTOMER_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-extrabold py-3 px-4 rounded-2xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 text-xs text-center cursor-pointer"
            >
              <Smartphone className="w-4 h-4" />
              <span>Order on Customer App</span>
            </a>

            <a
              id="order-via-call-btn"
              href={`tel:${BUSINESS_INFO.phone}`}
              className="bg-stone-900 hover:bg-black text-white font-extrabold py-3 px-4 rounded-2xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 text-xs text-center cursor-pointer"
            >
              <Phone className="w-4 h-4 text-red-500" />
              <span>Call Hotline ({BUSINESS_INFO.phone})</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
