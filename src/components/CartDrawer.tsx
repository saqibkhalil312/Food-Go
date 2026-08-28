import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Tag,
  Check,
  Percent,
  Sparkles,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { PROMO_COUPONS } from '../data/mockData';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartSubtotal,
    cartDeliveryFee,
    cartTax,
    cartDiscount,
    cartTotal,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    setActivePage,
  } = useFoodGo();

  const [couponInput, setCouponInput] = useState('');

  if (!isCartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
      setCouponInput('');
    }
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-950/70 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-stone-900 leading-tight">
                My Food Cart
              </h3>
              <p className="text-xs text-stone-600">
                {cart.length} unique {cart.length === 1 ? 'item' : 'items'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-stone-600 hover:text-red-600 font-medium px-2 py-1"
              >
                Clear
              </button>
            )}
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full text-stone-600 hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-600">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="font-extrabold text-lg text-stone-900">
                Your cart is empty
              </h4>
              <p className="text-xs text-stone-600 max-w-xs">
                Looks like you haven't added any tasty burgers, pizzas, or chicken yet!
              </p>
              <button
                onClick={() => {
                  setIsCartOpen(false);
                  setActivePage('menu');
                }}
                className="mt-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-md transition-transform active:scale-95"
              >
                Browse Menu Now
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.cartItemId}
                  className="bg-stone-50 rounded-2xl p-3 border border-stone-200 flex gap-3 relative group"
                >
                  <img
                    src={item.food.image}
                    alt={item.food.name}
                    className="w-18 h-18 rounded-xl object-cover shrink-0 border border-stone-200"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="font-bold text-xs sm:text-sm text-stone-900 truncate">
                          {item.food.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.cartItemId)}
                          className="text-stone-600 hover:text-red-600 p-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Customization Tags */}
                      <div className="text-[11px] text-stone-600 mt-0.5 space-y-0.5">
                        {item.selectedSize && (
                          <div className="font-medium text-stone-700">
                            • Size: {item.selectedSize}
                          </div>
                        )}
                        {item.selectedSpice && (
                          <div className="font-medium text-amber-700">
                            • Spice: {item.selectedSpice}
                          </div>
                        )}
                        {item.selectedAddons && item.selectedAddons.length > 0 && (
                          <div className="text-stone-600 truncate">
                            • Add-ons: {item.selectedAddons.map((a) => a.optionName).join(', ')}
                          </div>
                        )}
                        {item.specialInstructions && (
                          <div className="italic text-stone-600">
                            Note: "{item.specialInstructions}"
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price & Quantity Controls */}
                    <div className="flex items-center justify-between pt-2 mt-1 border-t border-stone-200/60">
                      <span className="text-sm font-extrabold text-stone-900">
                        Rs. {item.itemTotalPrice}
                      </span>

                      <div className="flex items-center bg-white border border-stone-300 rounded-lg p-0.5 shadow-2xs">
                        <button
                          onClick={() => updateCartQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-1 rounded text-stone-600 hover:bg-stone-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-stone-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-1 rounded text-stone-600 hover:bg-stone-100"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with Calculations & Checkout Button */}
        {cart.length > 0 && (
          <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 space-y-3.5">
            
            {/* Promo Code Applicator */}
            {appliedCoupon ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-emerald-600" />
                  <div>
                    <span className="font-extrabold text-emerald-800 uppercase">
                      {appliedCoupon.code}
                    </span>
                    <span className="text-emerald-700 ml-1">applied!</span>
                  </div>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-stone-600 hover:text-red-600 text-xs font-bold underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Coupon code (e.g. FOODGO50)"
                  className="flex-1 px-3 py-2 bg-white border border-stone-300 rounded-xl text-xs uppercase placeholder:normal-case placeholder-stone-600 focus:outline-hidden focus:ring-1 focus:ring-red-500"
                />
                <button
                  type="submit"
                  className="bg-stone-900 hover:bg-black text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  Apply
                </button>
              </form>
            )}

            {/* Bill Summary Breakdown */}
            <div className="space-y-1.5 text-xs text-stone-600 pt-1">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">Rs. {cartSubtotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-semibold text-stone-900">
                  {cartDeliveryFee === 0 ? (
                    <span className="text-emerald-600 font-bold">FREE (Above Rs.1500)</span>
                  ) : (
                    `Rs. ${cartDeliveryFee}`
                  )}
                </span>
              </div>

              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span className="font-semibold text-stone-900">Rs. {cartTax}</span>
              </div>

              {cartDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Discount Applied</span>
                  <span>- Rs. {cartDiscount}</span>
                </div>
              )}

              <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline text-stone-900">
                <span className="font-extrabold text-sm">Total Pay</span>
                <span className="font-black text-lg text-red-600">
                  Rs. {cartTotal}
                </span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              id="cart-proceed-checkout-btn"
              onClick={handleProceedToCheckout}
              className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-extrabold py-3 px-4 rounded-2xl shadow-lg shadow-red-600/20 active:scale-95 transition-all flex items-center justify-center gap-2 text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
