import React, { useState } from 'react';
import {
  User,
  MapPin,
  Clock,
  Heart,
  Tag,
  CreditCard,
  Bell,
  LogOut,
  Phone,
  Mail,
  ShieldCheck,
  Plus,
  ArrowRight,
  RotateCcw,
  Check,
  Edit2,
  Trash2,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { BUSINESS_INFO, PROMO_COUPONS, PAYMENT_METHODS } from '../data/mockData';
import { FoodCard } from '../components/FoodCard';
import { DeliveryAddress } from '../types/food';

export const UserProfileView: React.FC = () => {
  const {
    orders,
    savedAddresses,
    addSavedAddress,
    favorites,
    menuItems,
    setActivePage,
    setActiveTrackedOrder,
    quickOrderDish,
    appliedCoupon,
    applyCoupon,
    showToast,
  } = useFoodGo();

  const [activeTab, setActiveTab] = useState<
    'orders' | 'favorites' | 'addresses' | 'coupons' | 'payments' | 'notifications'
  >('orders');

  const [userName, setUserName] = useState('Saqib Khalil');
  const [userEmail, setUserEmail] = useState(BUSINESS_INFO.email);
  const [userPhone, setUserPhone] = useState(BUSINESS_INFO.phone);

  const [notificationsEnabled, setNotificationsEnabled] = useState({
    orderUpdates: true,
    promoOffers: true,
    smsAlerts: true,
  });

  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newLabel, setNewLabel] = useState<'Home' | 'Office' | 'Other'>('Home');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('Islamabad');

  const favoriteFoodItems = menuItems.filter((item) => favorites.includes(item.id));

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet) return;
    const newAddr: DeliveryAddress = {
      id: 'addr-' + Date.now(),
      label: newLabel,
      recipientName: userName,
      phone: userPhone,
      street: newStreet,
      city: newCity,
    };
    addSavedAddress(newAddr);
    setShowAddressForm(false);
    setNewStreet('');
  };

  return (
    <div className="py-8 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header Card */}
        <div className="bg-gradient-to-r from-stone-900 via-stone-950 to-stone-900 text-white rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-xl mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-18 h-18 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white text-2xl font-black shadow-lg">
                SK
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-extrabold text-white">
                    {userName}
                  </h1>
                  <span className="bg-amber-400 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                    Food Go VIP
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-stone-300 mt-1">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-red-400" /> {userPhone}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-amber-400" /> {userEmail}
                  </span>
                </div>
                <div className="text-[11px] text-stone-400 mt-1">
                  Abixion Digital Marketing Member • 14 Total Orders Placed
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => showToast('Profile settings saved', 'success')}
                className="bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-stone-700 transition-colors"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </div>

        {/* Account Tabs Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 4 Columns: Tab Menu */}
          <div className="lg:col-span-4 space-y-2">
            <div className="bg-white rounded-3xl p-3 border border-stone-200 shadow-xs space-y-1">
              {[
                { id: 'orders', label: 'Order History', icon: <Clock className="w-4 h-4" />, count: orders.length },
                { id: 'favorites', label: 'Favorite Foods', icon: <Heart className="w-4 h-4" />, count: favorites.length },
                { id: 'addresses', label: 'Saved Addresses', icon: <MapPin className="w-4 h-4" />, count: savedAddresses.length },
                { id: 'coupons', label: 'Offers & Coupons', icon: <Tag className="w-4 h-4" />, count: PROMO_COUPONS.length },
                { id: 'payments', label: 'Payment Methods', icon: <CreditCard className="w-4 h-4" />, count: 4 },
                { id: 'notifications', label: 'Notifications & Alerts', icon: <Bell className="w-4 h-4" /> },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/20'
                        : 'text-stone-700 hover:bg-stone-100'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </div>
                    {tab.count !== undefined && (
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${
                          isActive ? 'bg-white text-red-600' : 'bg-stone-100 text-stone-600'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick Helpline Card */}
            <div className="bg-amber-50 rounded-3xl p-5 border border-amber-200 text-xs text-stone-800 space-y-2">
              <div className="font-extrabold text-amber-900 flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-red-600" />
                <span>24/7 Food Go Support</span>
              </div>
              <p className="text-stone-600 text-[11px]">
                Have a question about an active delivery or refund? Call our direct hotline anytime.
              </p>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="block text-center bg-stone-900 text-white font-bold py-2 rounded-xl text-xs hover:bg-black transition-colors"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>

          {/* Right 8 Columns: Active Tab Content */}
          <div className="lg:col-span-8">
            
            {/* TAB 1: Order History */}
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-stone-900">
                    Past & Active Orders
                  </h3>
                  <span className="text-xs text-stone-600 font-semibold">
                    {orders.length} total orders
                  </span>
                </div>

                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs space-y-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-stone-900 text-sm">
                            Order #{ord.orderNumber}
                          </span>
                          <span
                            className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                              ord.status === 'delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-red-100 text-red-700 animate-pulse'
                            }`}
                          >
                            {ord.status.replace('_', ' ')}
                          </span>
                        </div>
                        <span className="text-[11px] text-stone-600">{ord.createdAt}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-stone-900">
                          Rs. {ord.total}
                        </span>
                        <button
                          onClick={() => {
                            setActiveTrackedOrder(ord);
                            setActivePage('tracking');
                          }}
                          className="bg-stone-900 hover:bg-black text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-colors"
                        >
                          Track Live 🛵
                        </button>
                      </div>
                    </div>

                    {/* Order Items preview */}
                    <div className="space-y-2">
                      {ord.items.map((it) => (
                        <div key={it.cartItemId} className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <img
                              src={it.food.image}
                              alt={it.food.name}
                              className="w-8 h-8 rounded-lg object-cover"
                            />
                            <span className="font-bold text-stone-800">
                              {it.quantity}x {it.food.name}
                            </span>
                          </div>
                          <span className="text-stone-600 font-semibold">
                            Rs. {it.itemTotalPrice}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600">
                      <span>Delivered to: <strong>{ord.deliveryAddress.street}, {ord.deliveryAddress.city}</strong></span>
                      <button
                        onClick={() => {
                          ord.items.forEach((it) => quickOrderDish(it.food));
                        }}
                        className="text-red-600 hover:text-red-700 font-bold flex items-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reorder Again
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 2: Favorite Foods */}
            {activeTab === 'favorites' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-stone-900">
                    My Saved Favorites ({favorites.length})
                  </h3>
                  <button
                    onClick={() => setActivePage('menu')}
                    className="text-xs font-bold text-red-600 hover:text-red-700"
                  >
                    + Add More
                  </button>
                </div>

                {favoriteFoodItems.length === 0 ? (
                  <div className="bg-white rounded-3xl p-8 text-center border border-stone-200">
                    <Heart className="w-12 h-12 text-stone-300 mx-auto mb-2" />
                    <h4 className="font-bold text-stone-800 text-sm">No favorites saved yet</h4>
                    <p className="text-xs text-stone-600 mt-1">Tap the heart on any dish in the menu to save it here!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {favoriteFoodItems.map((food) => (
                      <FoodCard key={food.id} food={food} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: Saved Addresses */}
            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-stone-900">
                    Saved Delivery Addresses
                  </h3>
                  <button
                    onClick={() => setShowAddressForm(true)}
                    className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Address
                  </button>
                </div>

                {showAddressForm && (
                  <form onSubmit={handleSaveNewAddress} className="bg-white rounded-3xl p-5 border border-red-300 shadow-sm space-y-3 text-xs">
                    <h4 className="font-bold text-stone-900">Add New Address</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {(['Home', 'Office', 'Other'] as const).map((lbl) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={() => setNewLabel(lbl)}
                          className={`py-1.5 rounded-xl font-bold border ${newLabel === lbl ? 'bg-red-600 text-white' : 'bg-stone-100'}`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      placeholder="Street address (e.g. Street 15, Sector G-11/2)"
                      value={newStreet}
                      onChange={(e) => setNewStreet(e.target.value)}
                      className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                      required
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddressForm(false)}
                        className="flex-1 py-2 bg-stone-200 text-stone-800 rounded-xl font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2 bg-red-600 text-white rounded-xl font-bold"
                      >
                        Save
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-3">
                  {savedAddresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200 shadow-xs flex items-start justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                          <MapPin className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-stone-900 text-sm">{addr.label}</span>
                            {addr.isDefault && (
                              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-700 mt-1">
                            {addr.street} {addr.buildingOrApt ? `, ${addr.buildingOrApt}` : ''}, {addr.city}
                          </p>
                          <div className="text-[11px] text-stone-600 mt-0.5">
                            Recipient: {addr.recipientName} • 📞 {addr.phone}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: Coupons & Offers */}
            {activeTab === 'coupons' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-stone-900">
                    Available Discount Vouchers
                  </h3>
                  <span className="text-xs text-stone-600 font-semibold">
                    {PROMO_COUPONS.length} active coupons
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {PROMO_COUPONS.map((c) => (
                    <div
                      key={c.code}
                      className="bg-white rounded-3xl p-5 border border-stone-200 shadow-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-black text-red-600 bg-red-50 px-2.5 py-1 rounded-lg">
                            {c.code}
                          </span>
                          <Tag className="w-4 h-4 text-red-500" />
                        </div>
                        <p className="text-xs font-semibold text-stone-800 mt-1">
                          {c.description}
                        </p>
                        <span className="text-[11px] text-stone-600 block mt-1">
                          Valid until {c.expiryDate}
                        </span>
                      </div>

                      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-700">
                          Min. Order: Rs. {c.minOrder}
                        </span>
                        <button
                          onClick={() => applyCoupon(c.code)}
                          className="bg-stone-900 hover:bg-black text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all"
                        >
                          Use Coupon
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 5: Payment Methods */}
            {activeTab === 'payments' && (
              <div className="space-y-4">
                <h3 className="text-lg font-extrabold text-stone-900">
                  Configured Payment Methods
                </h3>

                <div className="space-y-3">
                  {PAYMENT_METHODS.map((pm) => (
                    <div
                      key={pm.id}
                      className="bg-white rounded-3xl p-4 border border-stone-200 shadow-xs flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                          <CreditCard className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-stone-900">{pm.title}</div>
                          <div className="text-[11px] text-stone-600">{pm.subtitle}</div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-600">Active</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 6: Notifications & Alerts */}
            {activeTab === 'notifications' && (
              <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
                <h3 className="text-lg font-extrabold text-stone-900">
                  Notification Settings
                </h3>

                <div className="space-y-4 text-xs">
                  <div className="flex items-center justify-between py-2 border-b border-stone-100">
                    <div>
                      <div className="font-bold text-stone-900">Live Order Status Alerts</div>
                      <div className="text-stone-600">Receive instant push notification when rider is assigned or arriving.</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notificationsEnabled.orderUpdates}
                      onChange={(e) => setNotificationsEnabled((p) => ({ ...p, orderUpdates: e.target.checked }))}
                      className="w-5 h-5 accent-red-600 rounded"
                    />
                  </div>

                  <div className="flex items-center justify-between py-2 border-b border-stone-100">
                    <div>
                      <div className="font-bold text-stone-900">Promotional Discounts & 50% Off Vouchers</div>
                      <div className="text-stone-600">Get notified about weekend flash sales and promo deals.</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notificationsEnabled.promoOffers}
                      onChange={(e) => setNotificationsEnabled((p) => ({ ...p, promoOffers: e.target.checked }))}
                      className="w-5 h-5 accent-red-600 rounded"
                    />
                  </div>

                  <div className="flex items-center justify-between py-2">
                    <div>
                      <div className="font-bold text-stone-900">SMS Verification on 03070786804</div>
                      <div className="text-stone-600">Receive fast OTP and dispatch SMS directly on your phone.</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notificationsEnabled.smsAlerts}
                      onChange={(e) => setNotificationsEnabled((p) => ({ ...p, smsAlerts: e.target.checked }))}
                      className="w-5 h-5 accent-red-600 rounded"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
