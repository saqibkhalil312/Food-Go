import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  CreditCard,
  Wallet,
  Truck,
  ShieldCheck,
  CheckCircle,
  Plus,
  ArrowRight,
  ChevronLeft,
  DollarSign,
  Lock,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { PAYMENT_METHODS } from '../data/mockData';
import { DeliveryAddress, PaymentMethod } from '../types/food';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    cartDeliveryFee,
    cartTax,
    cartDiscount,
    cartTotal,
    appliedCoupon,
    selectedAddress,
    setSelectedAddress,
    savedAddresses,
    addSavedAddress,
    selectedPaymentMethod,
    setSelectedPaymentMethod,
    placeOrder,
    setActivePage,
  } = useFoodGo();

  const [showAddAddressModal, setShowAddAddressModal] = useState(false);
  const [deliverySpeed, setDeliverySpeed] = useState<'express' | 'standard'>('express');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [riderTip, setRiderTip] = useState<number>(50);

  // New address form fields
  const [newLabel, setNewLabel] = useState<'Home' | 'Office' | 'Other'>('Home');
  const [newName, setNewName] = useState('Saqib Khalil');
  const [newPhone, setNewPhone] = useState('03070786804');
  const [newStreet, setNewStreet] = useState('');
  const [newBuilding, setNewBuilding] = useState('');
  const [newCity, setNewCity] = useState('Islamabad');

  const grandTotal = cartTotal + riderTip + (deliverySpeed === 'express' ? 50 : 0);

  const handleAddNewAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet.trim()) return;

    const newAddr: DeliveryAddress = {
      id: 'addr-' + Date.now(),
      label: newLabel,
      recipientName: newName,
      phone: newPhone,
      street: newStreet,
      buildingOrApt: newBuilding,
      city: newCity,
    };

    addSavedAddress(newAddr);
    setShowAddAddressModal(false);
    setNewStreet('');
    setNewBuilding('');
  };

  const handleConfirmOrder = () => {
    placeOrder(deliveryNotes);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-stone-50">
        <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-2xl mb-4">
          🛒
        </div>
        <h2 className="text-2xl font-extrabold text-stone-900">Your cart is empty</h2>
        <p className="text-sm text-stone-600 max-w-sm mt-1 mb-6">
          Please add some delicious burgers, pizzas, or chicken to proceed with checkout.
        </p>
        <button
          onClick={() => setActivePage('menu')}
          className="bg-red-600 text-white font-bold px-6 py-3 rounded-xl shadow-md transition-transform active:scale-95 text-sm"
        >
          Explore Menu
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 bg-stone-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation & Header */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setActivePage('menu')}
            className="p-2 bg-white rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
              Order Checkout
            </h1>
            <p className="text-xs text-stone-600">
              Review your delivery address, payment method, and food items.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 7 Columns: Delivery Address, Speed & Payment Forms */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Delivery Address Card */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold text-sm">
                    1
                  </div>
                  <h3 className="font-extrabold text-base text-stone-900">
                    Delivery Address
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddAddressModal(true)}
                  className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1 bg-red-50 px-2.5 py-1 rounded-lg"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </button>
              </div>

              {/* Saved addresses selector */}
              <div className="space-y-2.5">
                {savedAddresses.map((addr) => {
                  const isSelected = selectedAddress.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      onClick={() => setSelectedAddress(addr)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                        isSelected
                          ? 'border-red-600 bg-red-50/50 shadow-xs'
                          : 'border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center ${
                            isSelected ? 'border-red-600 bg-red-600 text-white' : 'border-stone-300'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-stone-900">
                              {addr.recipientName} ({addr.label})
                            </span>
                            <span className="text-[11px] text-stone-600">
                              📞 {addr.phone}
                            </span>
                          </div>
                          <p className="text-xs text-stone-700 mt-0.5">
                            {addr.street} {addr.buildingOrApt ? `, ${addr.buildingOrApt}` : ''}, {addr.city}
                          </p>
                          {addr.instructions && (
                            <p className="text-[11px] text-stone-600 italic mt-0.5">
                              Note: {addr.instructions}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Delivery Speed Options */}
              <div className="mt-4 pt-4 border-t border-stone-100">
                <label className="text-xs font-bold text-stone-800 mb-2 block">
                  Delivery Speed
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliverySpeed('express')}
                    className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      deliverySpeed === 'express'
                        ? 'border-red-600 bg-red-50/60 font-bold'
                        : 'border-stone-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-stone-900 flex items-center gap-1">
                        <span>⚡ Priority Express</span>
                      </div>
                      <div className="text-[11px] text-stone-600">18-25 mins (Direct)</div>
                    </div>
                    <span className="text-xs font-extrabold text-red-600">+Rs. 50</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliverySpeed('standard')}
                    className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      deliverySpeed === 'standard'
                        ? 'border-red-600 bg-red-50/60 font-bold'
                        : 'border-stone-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-stone-900">Standard Delivery</div>
                      <div className="text-[11px] text-stone-600">30-40 mins</div>
                    </div>
                    <span className="text-xs font-semibold text-stone-600">Standard</span>
                  </button>
                </div>
              </div>

              {/* Delivery Note */}
              <div className="mt-3">
                <input
                  type="text"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="Rider instructions (e.g. Leave with guard, ring doorbell)..."
                  className="w-full px-3.5 py-2 bg-stone-100 border border-stone-200 rounded-xl text-xs placeholder-stone-600 focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-red-500"
                />
              </div>
            </div>

            {/* 2. Payment Method Selector */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm">
                  2
                </div>
                <h3 className="font-extrabold text-base text-stone-900">
                  Select Payment Method
                </h3>
              </div>

              <div className="space-y-2.5">
                {PAYMENT_METHODS.map((pm) => {
                  const isSelected = selectedPaymentMethod.id === pm.id;
                  return (
                    <div
                      key={pm.id}
                      onClick={() => setSelectedPaymentMethod(pm)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                        isSelected
                          ? 'border-red-600 bg-red-50/60 shadow-xs'
                          : 'border-stone-200 hover:bg-stone-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? 'border-red-600 bg-red-600 text-white' : 'border-stone-300'
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-stone-900">
                            {pm.title}
                          </div>
                          <div className="text-[11px] text-stone-600">
                            {pm.subtitle}
                          </div>
                        </div>
                      </div>

                      {pm.type === 'cod' && (
                        <span className="text-[11px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-md">
                          Most Popular
                        </span>
                      )}
                      {pm.type === 'card' && (
                        <span className="text-xs text-stone-600 font-mono">
                          {pm.details}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Rider Tip Selection */}
              <div className="mt-4 pt-4 border-t border-stone-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-stone-800">
                    Add Tip for Food Go Rider (Optional)
                  </span>
                  <span className="text-xs font-bold text-red-600">
                    Rs. {riderTip}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {[0, 30, 50, 100, 200].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setRiderTip(amount)}
                      className={`flex-1 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                        riderTip === amount
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      {amount === 0 ? 'No Tip' : `Rs. ${amount}`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Right 5 Columns: Order Summary & Confirm Button */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-xs sticky top-24 space-y-4">
              <h3 className="font-extrabold text-base text-stone-900 border-b border-stone-100 pb-3">
                Order Review ({cart.length} items)
              </h3>

              {/* Items List */}
              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.food.image}
                        alt={item.food.name}
                        className="w-10 h-10 rounded-lg object-cover border shrink-0"
                      />
                      <div className="truncate">
                        <div className="font-bold text-stone-900 truncate">
                          {item.quantity}x {item.food.name}
                        </div>
                        <div className="text-[10px] text-stone-600 truncate">
                          {item.selectedSize ? `${item.selectedSize} ` : ''}
                          {item.selectedSpice ? `• ${item.selectedSpice}` : ''}
                        </div>
                      </div>
                    </div>
                    <span className="font-bold text-stone-900 shrink-0 ml-2">
                      Rs. {item.itemTotalPrice}
                    </span>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Food Subtotal</span>
                  <span className="font-semibold text-stone-900">Rs. {cartSubtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-stone-900">
                    {cartDeliveryFee === 0 ? (
                      <span className="text-emerald-600 font-bold">FREE</span>
                    ) : (
                      `Rs. ${cartDeliveryFee}`
                    )}
                  </span>
                </div>
                {deliverySpeed === 'express' && (
                  <div className="flex justify-between text-amber-700 font-semibold">
                    <span>Priority Express Handling</span>
                    <span>+Rs. 50</span>
                  </div>
                )}
                {riderTip > 0 && (
                  <div className="flex justify-between text-stone-700">
                    <span>Rider Appreciation Tip</span>
                    <span>+Rs. {riderTip}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>GST Taxes (5%)</span>
                  <span className="font-semibold text-stone-900">Rs. {cartTax}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Voucher ({appliedCoupon?.code})</span>
                    <span>- Rs. {cartDiscount}</span>
                  </div>
                )}
                <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline text-stone-900">
                  <span className="font-extrabold text-base">Grand Total</span>
                  <span className="font-black text-2xl text-red-600">
                    Rs. {grandTotal}
                  </span>
                </div>
              </div>

              {/* Safe Checkout Badge */}
              <div className="bg-stone-50 rounded-xl p-2.5 flex items-center gap-2 text-[11px] text-stone-600">
                <Lock className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>256-bit Encrypted Checkout • 100% Satisfaction Guaranteed</span>
              </div>

              {/* Confirm & Place Order CTA */}
              <button
                id="confirm-place-order-btn"
                onClick={handleConfirmOrder}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-extrabold py-3.5 px-4 rounded-2xl shadow-xl shadow-red-600/30 active:scale-95 transition-all flex items-center justify-center gap-2 text-base"
              >
                <span>Confirm & Place Order</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Add New Address Modal / Bottom-Sheet */}
      {showAddAddressModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-6 relative">
            <h3 className="text-lg font-extrabold text-stone-900 mb-4">
              Add New Delivery Address
            </h3>

            <form onSubmit={handleAddNewAddressSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-stone-700 block mb-1">Tag / Label</label>
                <div className="flex gap-2">
                  {(['Home', 'Office', 'Other'] as const).map((lbl) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setNewLabel(lbl)}
                      className={`flex-1 py-1.5 rounded-xl border font-bold ${
                        newLabel === lbl ? 'bg-red-600 text-white border-red-600' : 'bg-stone-50 border-stone-200'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-stone-700 block mb-1">Recipient Name</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 block mb-1">Contact Phone</label>
                <input
                  type="tel"
                  required
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-stone-700 block mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Street 14, Sector F-8/1"
                  value={newStreet}
                  onChange={(e) => setNewStreet(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-stone-700 block mb-1">House / Apt #</label>
                  <input
                    type="text"
                    placeholder="e.g. House 42-A"
                    value={newBuilding}
                    onChange={(e) => setNewBuilding(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-stone-700 block mb-1">City</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddAddressModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-stone-300 font-bold text-stone-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
