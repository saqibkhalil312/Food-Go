import React, { useState, useEffect } from 'react';
import {
  CheckCircle,
  Clock,
  Bike,
  Phone,
  MessageSquare,
  MapPin,
  ChefHat,
  ShoppingBag,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Send,
  X,
  Play,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { OrderStatus } from '../types/food';
import { BUSINESS_INFO } from '../data/mockData';

export const OrderTrackingView: React.FC = () => {
  const {
    activeTrackedOrder,
    advanceOrderStatus,
    orders,
    setActiveTrackedOrder,
    setActivePage,
    quickOrderDish,
  } = useFoodGo();

  const order = activeTrackedOrder || orders[0];

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<
    { sender: 'rider' | 'user'; text: string; time: string }[]
  >([
    {
      sender: 'rider',
      text: `Assalam o Alaikum! I'm Rashid Khan, your Food Go rider. Your food is securely packed in my thermal bag and I'm on the way!`,
      time: '10:48 AM',
    },
  ]);

  const [simulatedMinutesLeft, setSimulatedMinutesLeft] = useState(14);

  // Live simulated timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setSimulatedMinutesLeft((m) => (m > 1 ? m - 1 : 1));
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatMessages((prev) => [
      ...prev,
      {
        sender: 'user',
        text: userMsg,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setChatInput('');

    // Rider automated reply
    setTimeout(() => {
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'rider',
          text: `Got it! Just reaching your street in 3 minutes. Please be ready at the gate.`,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    }, 1200);
  };

  const stepsList: { status: OrderStatus; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      status: 'confirmed',
      label: 'Order Confirmed',
      icon: <CheckCircle className="w-5 h-5" />,
      desc: 'Order accepted & kitchen notified',
    },
    {
      status: 'preparing',
      label: 'Food Being Prepared',
      icon: <ChefHat className="w-5 h-5" />,
      desc: 'Fresh cooking on the grill',
    },
    {
      status: 'rider_assigned',
      label: 'Rider Assigned',
      icon: <Bike className="w-5 h-5" />,
      desc: 'Rashid Khan arrived at restaurant',
    },
    {
      status: 'out_for_delivery',
      label: 'Out for Delivery',
      icon: <MapPin className="w-5 h-5" />,
      desc: 'Rider heading to your location',
    },
    {
      status: 'delivered',
      label: 'Delivered',
      icon: <Sparkles className="w-5 h-5" />,
      desc: 'Piping hot meal handed over',
    },
  ];

  const statusOrder: OrderStatus[] = [
    'confirmed',
    'preparing',
    'rider_assigned',
    'out_for_delivery',
    'delivered',
  ];

  const currentStepIdx = statusOrder.indexOf(order?.status || 'out_for_delivery');

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-stone-50">
        <h2 className="text-2xl font-extrabold text-stone-900">No active orders</h2>
        <p className="text-sm text-stone-600 mt-1 mb-6">
          You haven't placed an order yet. Choose delicious food from our menu!
        </p>
        <button
          onClick={() => setActivePage('menu')}
          className="bg-red-600 text-white font-bold px-6 py-3 rounded-xl shadow-md text-sm"
        >
          Browse Menu
        </button>
      </div>
    );
  }

  return (
    <div className="py-8 bg-stone-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold text-red-600 bg-red-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Live GPS Tracking
              </span>
              <span className="text-xs text-stone-600">
                Order #{order.orderNumber}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight mt-1">
              {order.status === 'delivered' ? 'Order Delivered! 🎉' : 'Your Meal Is On Its Way! 🛵'}
            </h1>
          </div>

          {/* Simulation Controller for Quick Demo */}
          <div className="bg-white border border-stone-200 rounded-2xl p-2 flex items-center gap-1.5 shadow-xs">
            <span className="text-[11px] font-bold text-stone-600 px-2">
              Demo Step:
            </span>
            {statusOrder.map((st, idx) => (
              <button
                key={st}
                onClick={() => advanceOrderStatus(order.id, st)}
                className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-colors ${
                  order.status === st
                    ? 'bg-red-600 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left 7 Columns: Real-Time Stepper & Simulated Interactive Map */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* ETA Banner */}
            <div className="bg-gradient-to-r from-stone-900 via-stone-950 to-stone-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-stone-400 font-semibold uppercase tracking-wider">
                    Estimated Arrival Time
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-amber-400 mt-1 flex items-center gap-2">
                    <Clock className="w-8 h-8 animate-pulse" />
                    <span>{order.status === 'delivered' ? 'Delivered' : `${simulatedMinutesLeft} - ${simulatedMinutesLeft + 8} Mins`}</span>
                  </div>
                  <p className="text-xs text-stone-300 mt-1">
                    Delivering to: <strong className="text-white">{order.deliveryAddress.street}, {order.deliveryAddress.city}</strong>
                  </p>
                </div>

                <div className="bg-stone-800/80 border border-stone-700 px-4 py-3 rounded-2xl text-center sm:text-right shrink-0">
                  <div className="text-[11px] text-stone-400">Total Amount</div>
                  <div className="text-xl font-extrabold text-white">
                    Rs. {order.total}
                  </div>
                  <span className="text-[10px] text-emerald-400 font-bold">
                    {order.paymentMethod.title}
                  </span>
                </div>
              </div>
            </div>

            {/* 5-Step Visual Stepper */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
              <h3 className="font-extrabold text-base text-stone-900 mb-6">
                Live Status Tracker
              </h3>

              <div className="relative">
                {/* Vertical connecting line */}
                <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-stone-200" />

                <div className="space-y-6">
                  {stepsList.map((st, idx) => {
                    const isCompleted = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;

                    return (
                      <div key={st.status} className="relative flex items-start gap-4">
                        {/* Circle Indicator */}
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm z-10 transition-all shadow-xs ${
                            isCurrent
                              ? 'bg-red-600 text-white ring-4 ring-red-100 scale-110'
                              : isCompleted
                              ? 'bg-emerald-500 text-white'
                              : 'bg-stone-100 text-stone-600 border border-stone-200'
                          }`}
                        >
                          {st.icon}
                        </div>

                        {/* Step Description */}
                        <div className="flex-1 pt-1">
                          <div className="flex items-center justify-between">
                            <h4
                              className={`text-sm font-bold ${
                                isCurrent
                                  ? 'text-red-600 font-black'
                                  : isCompleted
                                  ? 'text-stone-900'
                                  : 'text-stone-600'
                              }`}
                            >
                              {st.label}
                            </h4>
                            {isCurrent && (
                              <span className="text-[10px] bg-red-100 text-red-700 font-extrabold px-2 py-0.5 rounded-full animate-pulse">
                                Active Now
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-600 mt-0.5">
                            {st.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Simulated Live GPS Map View */}
            <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <h3 className="font-extrabold text-base text-stone-900">
                    Live GPS Radar Map
                  </h3>
                </div>
                <span className="text-xs font-semibold text-stone-600">
                  Rider Speed: 32 km/h
                </span>
              </div>

              {/* Styled Interactive Canvas-like Map Graphic */}
              <div className="relative h-64 sm:h-72 w-full bg-stone-900 rounded-2xl overflow-hidden border border-stone-800 flex items-center justify-center">
                
                {/* SVG Roads and Grid */}
                <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#374151" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  
                  {/* Glowing Route Path */}
                  <path
                    d="M 60,180 Q 160,80 260,140 T 460,90"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="8 6"
                    className="animate-pulse"
                  />
                </svg>

                {/* Restaurant Marker (Origin) */}
                <div className="absolute left-8 bottom-12 bg-stone-950/90 border border-stone-700 text-white p-2 rounded-xl text-center shadow-lg">
                  <span className="text-lg block">🏪</span>
                  <div className="text-[10px] font-bold text-amber-400">Food Go Kitchen</div>
                  <div className="text-[9px] text-stone-400">Sector F-6 Hub</div>
                </div>

                {/* Animated Moving Rider Marker */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white p-2.5 rounded-2xl shadow-xl border-2 border-white animate-bounce flex items-center gap-1.5 z-20">
                  <Bike className="w-5 h-5 text-white" />
                  <div className="text-left leading-none">
                    <div className="text-[10px] font-black">Rashid (Rider)</div>
                    <div className="text-[8px] text-red-100">1.8 km away</div>
                  </div>
                </div>

                {/* Customer Destination Marker */}
                <div className="absolute right-8 top-12 bg-emerald-950/90 border border-emerald-600 text-white p-2 rounded-xl text-center shadow-lg">
                  <span className="text-lg block">📍</span>
                  <div className="text-[10px] font-bold text-emerald-400">Your Home</div>
                  <div className="text-[9px] text-stone-300">{order.deliveryAddress.city}</div>
                </div>

                {/* Bottom Overlay Pill */}
                <div className="absolute bottom-3 left-4 right-4 bg-stone-950/90 backdrop-blur-md border border-stone-800 text-stone-300 text-xs px-3 py-2 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bike className="w-4 h-4 text-red-500" />
                    <span>Rider taking express bypass route</span>
                  </div>
                  <span className="text-amber-400 font-bold text-[11px]">On Schedule</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right 5 Columns: Rider Card, Live Chat & Receipt */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Rider Information Card */}
            {order.rider && (
              <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
                <h3 className="font-extrabold text-sm text-stone-900 uppercase tracking-wider text-stone-600">
                  Assigned Delivery Partner
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={order.rider.avatar}
                      alt={order.rider.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-red-500 shadow-xs"
                    />
                    <div>
                      <h4 className="font-extrabold text-base text-stone-900">
                        {order.rider.name}
                      </h4>
                      <p className="text-xs text-stone-600">
                        {order.rider.vehicle}
                      </p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className="text-amber-500 text-xs font-bold">★ {order.rider.rating}</span>
                        <span className="text-[10px] text-stone-600">(1,240 deliveries)</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Call & Chat Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={`tel:${BUSINESS_INFO.phone}`}
                    className="bg-stone-900 hover:bg-black text-white py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-xs"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-400" />
                    <span>Call ({BUSINESS_INFO.phone})</span>
                  </a>

                  <button
                    onClick={() => setChatOpen(true)}
                    className="bg-red-600 hover:bg-red-700 text-white py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-red-600/20"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Chat with Rider</span>
                  </button>
                </div>
              </div>
            )}

            {/* Itemized Order Receipt Card */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                <h3 className="font-extrabold text-base text-stone-900">
                  Order Summary
                </h3>
                <span className="text-xs text-stone-600 font-mono">
                  {order.createdAt}
                </span>
              </div>

              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.cartItemId} className="flex justify-between items-start text-xs">
                    <div>
                      <div className="font-bold text-stone-900">
                        {item.quantity}x {item.food.name}
                      </div>
                      <div className="text-[11px] text-stone-600">
                        {item.selectedSize ? `${item.selectedSize}` : ''}
                        {item.selectedSpice ? ` • ${item.selectedSpice}` : ''}
                        {item.selectedAddons && item.selectedAddons.length > 0
                          ? ` • ${item.selectedAddons.map((a) => a.optionName).join(', ')}`
                          : ''}
                      </div>
                    </div>
                    <span className="font-extrabold text-stone-900">
                      Rs. {item.itemTotalPrice}
                    </span>
                  </div>
                ))}
              </div>

              {/* Breakdown */}
              <div className="pt-3 border-t border-stone-100 space-y-1.5 text-xs text-stone-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-900">Rs. {order.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-semibold text-stone-900">Rs. {order.deliveryFee}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax GST (5%)</span>
                  <span className="font-semibold text-stone-900">Rs. {order.tax}</span>
                </div>
                {order.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount Voucher</span>
                    <span>- Rs. {order.discount}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline text-stone-900">
                  <span className="font-extrabold text-sm">Paid Total</span>
                  <span className="font-black text-xl text-red-600">
                    Rs. {order.total}
                  </span>
                </div>
              </div>

              {/* Order Support info */}
              <div className="bg-stone-50 rounded-xl p-3 text-[11px] text-stone-600 space-y-1">
                <div>Need help with your order? Contact helpline:</div>
                <div className="font-bold text-stone-900">
                  📞 {BUSINESS_INFO.phone} • {BUSINESS_INFO.email}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Rider Chat Drawer / Modal */}
      {chatOpen && (
        <div className="fixed inset-0 z-50 bg-stone-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col h-[500px]">
            
            {/* Chat Header */}
            <div className="p-4 bg-stone-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white font-bold">
                  RK
                </div>
                <div>
                  <h4 className="font-bold text-sm">Rashid Khan (Rider)</h4>
                  <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Online • On route
                  </p>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="p-1 rounded-full text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-stone-50 text-xs">
              {chatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-red-600 text-white rounded-br-none'
                        : 'bg-white text-stone-900 border border-stone-200 rounded-bl-none shadow-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[9px] text-stone-600 mt-1 px-1">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-stone-200 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a message to rider..."
                className="flex-1 px-3.5 py-2 bg-stone-100 border border-stone-300 rounded-xl text-xs focus:bg-white focus:outline-hidden focus:ring-1 focus:ring-red-500"
              />
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white p-2.5 rounded-xl transition-colors shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        </div>
      )}
    </div>
  );
};
