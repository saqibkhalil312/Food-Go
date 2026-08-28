import React, { useState } from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  ShoppingBag,
  Users,
  Utensils,
  Bike,
  DollarSign,
  Tag,
  Star,
  CheckCircle,
  Clock,
  Plus,
  Search,
  Filter,
  Eye,
  Sliders,
  AlertCircle,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { FOOD_ITEMS, PROMO_COUPONS, TESTIMONIALS, CATEGORIES, foodGoLogo } from '../data/mockData';
import { OrderStatus, FoodItem } from '../types/food';

export const AdminDashboardView: React.FC = () => {
  const {
    orders,
    menuItems,
    toggleItemAvailability,
    addNewMenuItem,
    advanceOrderStatus,
    showToast,
  } = useFoodGo();

  const [activeAdminTab, setActiveAdminTab] = useState<
    'overview' | 'orders' | 'menu' | 'coupons' | 'reviews' | 'analytics'
  >('overview');

  const [orderFilterStatus, setOrderFilterStatus] = useState<string>('all');
  const [showAddDishModal, setShowAddDishModal] = useState(false);

  // New dish form
  const [dishName, setDishName] = useState('');
  const [dishCat, setDishCat] = useState('Burgers');
  const [dishPrice, setDishPrice] = useState(650);
  const [dishDesc, setDishDesc] = useState('');

  // Key metrics calculation
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0) + 148500;
  const totalOrdersCount = orders.length + 384;
  const activeCustomersCount = 942;
  const partnerKitchensCount = 18;
  const activeRidersCount = 24;

  const handleCreateDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dishName.trim()) return;

    const newItem: FoodItem = {
      id: 'dish-' + Date.now(),
      name: dishName,
      category: dishCat as any,
      description: dishDesc || 'Freshly prepared specialty dish with signature seasoning.',
      price: Number(dishPrice),
      rating: 4.9,
      reviewCount: 1,
      deliveryTime: '20-25 mins',
      image: menuItems[0].image,
      isPopular: true,
    };

    addNewMenuItem(newItem);
    setShowAddDishModal(false);
    setDishName('');
    setDishDesc('');
  };

  return (
    <div className="py-8 bg-stone-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 bg-stone-900 text-white p-6 rounded-3xl shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-lg border border-stone-700 bg-white p-0.5 shrink-0">
              <img
                src={foodGoLogo}
                alt="Food Go Logo"
                className="w-full h-full object-cover rounded-xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-purple-500/20 text-purple-300 border border-purple-500/40 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Backoffice System
                </span>
                <span className="text-xs text-stone-400">Food Go Portal v2.4</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-0.5">
                Food Go Central Admin Panel
              </h1>
              <p className="text-xs text-stone-400">
                Live operations, revenue analytics, real-time dispatch, and menu control.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowAddDishModal(true)}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold px-4 py-2.5 rounded-xl shadow-md flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Dish</span>
            </button>
          </div>
        </div>

        {/* Top KPI Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          
          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-stone-200 shadow-xs">
            <div className="flex items-center justify-between text-xs text-stone-600 font-bold mb-1">
              <span>Total Revenue</span>
              <DollarSign className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-stone-900">
              Rs. {totalRevenue.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-1">
              +18.4% this week
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-stone-200 shadow-xs">
            <div className="flex items-center justify-between text-xs text-stone-600 font-bold mb-1">
              <span>Total Orders</span>
              <ShoppingBag className="w-4 h-4 text-red-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-stone-900">
              {totalOrdersCount}
            </div>
            <div className="text-[11px] text-red-600 font-semibold mt-1">
              98% Fulfillment Rate
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-stone-200 shadow-xs">
            <div className="flex items-center justify-between text-xs text-stone-600 font-bold mb-1">
              <span>Customers</span>
              <Users className="w-4 h-4 text-purple-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-stone-900">
              {activeCustomersCount}
            </div>
            <div className="text-[11px] text-purple-600 font-semibold mt-1">
              +42 new today
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-stone-200 shadow-xs">
            <div className="flex items-center justify-between text-xs text-stone-600 font-bold mb-1">
              <span>Kitchen Hubs</span>
              <Utensils className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-stone-900">
              {partnerKitchensCount}
            </div>
            <div className="text-[11px] text-amber-700 font-semibold mt-1">
              100% Active & Prep
            </div>
          </div>

          <div className="bg-white p-4 sm:p-5 rounded-3xl border border-stone-200 shadow-xs col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between text-xs text-stone-600 font-bold mb-1">
              <span>Riders on Road</span>
              <Bike className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-stone-900">
              {activeRidersCount}
            </div>
            <div className="text-[11px] text-blue-600 font-semibold mt-1">
              Avg dispatch: 4 mins
            </div>
          </div>

        </div>

        {/* Admin Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-stone-200 scrollbar-none">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
            { id: 'orders', label: `Live Orders (${orders.length})`, icon: <ShoppingBag className="w-4 h-4" /> },
            { id: 'menu', label: `Menu Items (${menuItems.length})`, icon: <Utensils className="w-4 h-4" /> },
            { id: 'coupons', label: 'Coupons & Offers', icon: <Tag className="w-4 h-4" /> },
            { id: 'reviews', label: 'Customer Reviews', icon: <Star className="w-4 h-4" /> },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveAdminTab(t.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all ${
                activeAdminTab === t.id
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'bg-white text-stone-700 hover:bg-stone-200 border border-stone-200'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: Overview with Revenue Graphic & Activity */}
        {activeAdminTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Revenue Analytics Visual Chart */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-extrabold text-lg text-stone-900">
                    Weekly Sales & Demand Curve
                  </h3>
                  <p className="text-xs text-stone-600">Peak ordering times: 1:00 PM (Lunch) & 8:30 PM (Dinner)</p>
                </div>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full">
                  Live Stream Active
                </span>
              </div>

              {/* Styled SVG Chart */}
              <div className="h-48 w-full relative flex items-end justify-between gap-3 pt-6 px-2">
                {[
                  { day: 'Mon', height: '60%', amount: 'Rs. 18.5k' },
                  { day: 'Tue', height: '75%', amount: 'Rs. 22.1k' },
                  { day: 'Wed', height: '65%', amount: 'Rs. 19.8k' },
                  { day: 'Thu', height: '85%', amount: 'Rs. 26.4k' },
                  { day: 'Fri', height: '95%', amount: 'Rs. 31.2k' },
                  { day: 'Sat', height: '100%', amount: 'Rs. 36.8k' },
                  { day: 'Sun', height: '90%', amount: 'Rs. 29.5k' },
                ].map((bar) => (
                  <div key={bar.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[10px] font-bold text-stone-700 opacity-0 group-hover:opacity-100 transition-opacity">
                      {bar.amount}
                    </span>
                    <div
                      style={{ height: bar.height }}
                      className="w-full max-w-[48px] bg-gradient-to-t from-red-600 to-amber-500 rounded-t-xl group-hover:brightness-110 transition-all shadow-xs"
                    />
                    <span className="text-xs font-bold text-stone-600">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Orders Overview Table */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
              <h3 className="font-extrabold text-base text-stone-900 mb-4">
                Recent Dispatched Orders
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-600 font-bold uppercase tracking-wider text-[10px]">
                      <th className="pb-3">Order ID</th>
                      <th className="pb-3">Customer</th>
                      <th className="pb-3">Items</th>
                      <th className="pb-3">Total</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Quick Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {orders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-stone-50 transition-colors">
                        <td className="py-3 font-extrabold text-stone-900">
                          #{ord.orderNumber}
                        </td>
                        <td className="py-3">
                          <div className="font-bold text-stone-900">{ord.deliveryAddress.recipientName}</div>
                          <div className="text-[10px] text-stone-600">{ord.deliveryAddress.city}</div>
                        </td>
                        <td className="py-3">
                          {ord.items.map((i) => `${i.quantity}x ${i.food.name}`).join(', ')}
                        </td>
                        <td className="py-3 font-black text-stone-900">
                          Rs. {ord.total}
                        </td>
                        <td className="py-3">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                              ord.status === 'delivered'
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {ord.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          <select
                            value={ord.status}
                            onChange={(e) => advanceOrderStatus(ord.id, e.target.value as OrderStatus)}
                            className="bg-stone-100 border border-stone-300 rounded-lg px-2 py-1 text-[11px] font-bold"
                          >
                            <option value="confirmed">Confirmed</option>
                            <option value="preparing">Preparing</option>
                            <option value="rider_assigned">Rider Assigned</option>
                            <option value="out_for_delivery">Out for Delivery</option>
                            <option value="delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: Orders Management */}
        {activeAdminTab === 'orders' && (
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-stone-900">
                Live Kitchen & Rider Dispatch Orders
              </h3>
            </div>

            <div className="space-y-3">
              {orders.map((ord) => (
                <div
                  key={ord.id}
                  className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-black text-stone-900 text-sm">
                        #{ord.orderNumber}
                      </span>
                      <span className="text-xs text-stone-600">• {ord.createdAt}</span>
                      <span className="bg-stone-200 text-stone-800 font-bold text-[10px] px-2 py-0.5 rounded">
                        {ord.paymentMethod.title}
                      </span>
                    </div>

                    <div className="text-xs text-stone-700 mt-1">
                      Customer: <strong>{ord.deliveryAddress.recipientName}</strong> (📞 {ord.deliveryAddress.phone})
                    </div>
                    <div className="text-xs text-stone-600 mt-0.5">
                      Address: {ord.deliveryAddress.street}, {ord.deliveryAddress.city}
                    </div>

                    <div className="text-xs font-semibold text-red-700 mt-1">
                      Items: {ord.items.map((i) => `${i.quantity}x ${i.food.name}`).join(', ')}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-base font-black text-stone-900">
                        Rs. {ord.total}
                      </div>
                      <div className="text-[10px] text-stone-600">Assigned: Rashid Khan</div>
                    </div>

                    <select
                      value={ord.status}
                      onChange={(e) => advanceOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="bg-stone-900 text-white font-bold text-xs px-3 py-2 rounded-xl focus:outline-hidden"
                    >
                      <option value="confirmed">Confirmed</option>
                      <option value="preparing">Preparing in Kitchen</option>
                      <option value="rider_assigned">Rider Picked Up</option>
                      <option value="out_for_delivery">Out for Delivery</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: Menu Items Management */}
        {activeAdminTab === 'menu' && (
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-lg text-stone-900">
                Menu & Food Inventory Management
              </h3>
              <button
                onClick={() => setShowAddDishModal(true)}
                className="bg-red-600 text-white font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Item
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {menuItems.map((food) => (
                <div
                  key={food.id}
                  className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex gap-3"
                >
                  <img
                    src={food.image}
                    alt={food.name}
                    className="w-18 h-18 rounded-xl object-cover border shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-red-600 uppercase">
                        {food.category}
                      </span>
                      <h4 className="font-bold text-xs text-stone-900 truncate">
                        {food.name}
                      </h4>
                      <span className="text-xs font-black text-stone-900">
                        Rs. {food.price}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-stone-200 text-xs">
                      <span className="text-[11px] text-stone-600">
                        {food.isPopular ? 'In Stock (Active)' : 'Hidden'}
                      </span>
                      <button
                        onClick={() => toggleItemAvailability(food.id)}
                        className={`text-[10px] font-bold px-2 py-1 rounded-lg ${
                          food.isPopular ? 'bg-red-100 text-red-700' : 'bg-stone-200 text-stone-700'
                        }`}
                      >
                        {food.isPopular ? 'Set Unavailable' : 'Set Available'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Coupons Management */}
        {activeAdminTab === 'coupons' && (
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h3 className="font-extrabold text-lg text-stone-900">
              Active Promo Coupons & Campaigns
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROMO_COUPONS.map((c) => (
                <div
                  key={c.code}
                  className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex justify-between items-center"
                >
                  <div>
                    <span className="font-black text-red-600 text-sm bg-red-100 px-2 py-0.5 rounded">
                      {c.code}
                    </span>
                    <p className="text-xs text-stone-700 mt-1">{c.description}</p>
                    <span className="text-[10px] text-stone-600 block mt-0.5">
                      Min Order: Rs. {c.minOrder} • Exp: {c.expiryDate}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-emerald-600">Active</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Reviews */}
        {activeAdminTab === 'reviews' && (
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
            <h3 className="font-extrabold text-lg text-stone-900">
              Recent Customer Reviews & Feedback
            </h3>

            <div className="space-y-3">
              {TESTIMONIALS.map((t) => (
                <div key={t.id} className="bg-stone-50 rounded-2xl p-4 border border-stone-200 flex items-start gap-3">
                  <img src={t.avatar} alt={t.userName} className="w-10 h-10 rounded-full object-cover shrink-0" />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-xs text-stone-900">{t.userName} ({t.userCity})</h4>
                      <span className="text-amber-500 font-bold text-xs">★ {t.rating}.0</span>
                    </div>
                    <p className="text-xs text-stone-700 mt-1 italic">"{t.comment}"</p>
                    <div className="text-[10px] text-stone-600 mt-1">Favorite: {t.favoriteDish} • {t.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Add New Dish Modal */}
      {showAddDishModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-6">
            <h3 className="text-lg font-extrabold text-stone-900 mb-4">
              Add New Fast Food Dish
            </h3>

            <form onSubmit={handleCreateDish} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-stone-700 block mb-1">Dish Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Cheesy Jalapeno Tower Burger"
                  value={dishName}
                  onChange={(e) => setDishName(e.target.value)}
                  className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Category</label>
                  <select
                    value={dishCat}
                    onChange={(e) => setDishCat(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl font-bold"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-bold text-stone-700 block mb-1">Price (Rs.)</label>
                  <input
                    type="number"
                    required
                    value={dishPrice}
                    onChange={(e) => setDishPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-stone-700 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={dishDesc}
                  onChange={(e) => setDishDesc(e.target.value)}
                  placeholder="Short appetizing description..."
                  className="w-full px-3 py-2 bg-stone-100 border border-stone-300 rounded-xl"
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddDishModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-stone-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-red-600 text-white font-bold"
                >
                  Create Dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
