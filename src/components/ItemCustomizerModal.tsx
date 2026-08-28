import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, Check, Flame, Sparkles } from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { CartItem, SelectedAddon } from '../types/food';

export const ItemCustomizerModal: React.FC = () => {
  const { customizingItem, closeCustomizer, addToCart } = useFoodGo();

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedSpice, setSelectedSpice] = useState<string>('');
  const [selectedAddons, setSelectedAddons] = useState<SelectedAddon[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  useEffect(() => {
    if (customizingItem) {
      setQuantity(1);
      setSpecialInstructions('');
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

  // Calculate live item price based on base price, size increment, and add-ons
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
  const totalPrice = unitPrice * quantity;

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

  const handleConfirm = () => {
    const newCartItem: CartItem = {
      cartItemId: `cart-${customizingItem.id}-${Date.now()}`,
      food: customizingItem,
      quantity,
      selectedSize: selectedSize || undefined,
      selectedSpice: selectedSpice || undefined,
      selectedAddons,
      specialInstructions: specialInstructions.trim() || undefined,
      itemTotalPrice: totalPrice,
    };

    addToCart(newCartItem);
    closeCustomizer();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      <div
        className="bg-white w-full max-w-xl rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[92vh] sm:max-h-[85vh] flex flex-col animate-in slide-in-from-bottom-5 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Food Image & Close Button */}
        <div className="relative h-48 sm:h-56 bg-stone-900 shrink-0">
          <img
            src={customizingItem.image}
            alt={customizingItem.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            onClick={closeCustomizer}
            className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white p-2 rounded-full backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-black/50 px-2 py-0.5 rounded-md">
              {customizingItem.category}
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
              {customizingItem.name}
            </h2>
            <p className="text-xs text-stone-200 line-clamp-1 mt-0.5">
              {customizingItem.description}
            </p>
          </div>
        </div>

        {/* Scrollable Customization Options */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {customizingItem.addonGroups?.map((group) => (
            <div key={group.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-extrabold text-stone-900 flex items-center gap-1.5">
                  <span>{group.title}</span>
                  {group.required && (
                    <span className="text-[10px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded">
                      Required
                    </span>
                  )}
                </h4>
                <span className="text-xs text-stone-600">
                  {group.type === 'single' ? 'Pick 1' : 'Optional'}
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
                        {opt.price > 0 ? `+Rs. ${opt.price}` : 'Free'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Special Instructions */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-800 block">
              Special Kitchen Instructions (Optional)
            </label>
            <input
              type="text"
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              placeholder="e.g. Extra napkins, less sauce, ring bell twice..."
              className="w-full px-3.5 py-2.5 bg-stone-100 border border-stone-200 rounded-xl text-xs text-stone-900 placeholder-stone-600 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
            />
          </div>
        </div>

        {/* Modal Footer: Quantity & Confirm */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex items-center justify-between gap-4 shrink-0">
          {/* Quantity selector */}
          <div className="flex items-center bg-white border border-stone-300 rounded-xl p-1 shadow-xs">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              className="p-1.5 rounded-lg text-stone-700 hover:bg-stone-100 disabled:opacity-30"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="w-8 text-center font-extrabold text-sm text-stone-900">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="p-1.5 rounded-lg text-stone-700 hover:bg-stone-100"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart CTA */}
          <button
            id="modal-add-to-cart-btn"
            onClick={handleConfirm}
            className="flex-1 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-extrabold py-3 px-5 rounded-2xl shadow-lg shadow-red-600/20 active:scale-95 transition-all flex items-center justify-between text-sm"
          >
            <span>Add to Order</span>
            <span>Rs. {totalPrice}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
