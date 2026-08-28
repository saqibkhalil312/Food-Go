import React, { useState } from 'react';
import {
  Bike,
  Power,
  DollarSign,
  MapPin,
  CheckCircle2,
  XCircle,
  Phone,
  Navigation,
  Clock,
  ShieldCheck,
  Award,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { BUSINESS_INFO } from '../data/mockData';

export const RiderPanelView: React.FC = () => {
  const {
    isRiderOnline,
    setIsRiderOnline,
    riderEarningsToday,
    riderCompletedOrders,
    orders,
    acceptRiderDelivery,
    advanceOrderStatus,
    showToast,
  } = useFoodGo();

  const [pendingIncomingRequest, setPendingIncomingRequest] = useState({
    id: 'req-active-1',
    orderNumber: 'FG-98340',
    restaurant: 'Food Go Central Kitchen (Sector F-6)',
    customerName: 'Saqib Khalil',
    customerPhone: '03070786804',
    customerAddress: 'House 42-B, Sector F-7/2, Islamabad',
    distance: '2.4 km',
    estEarnings: 'Rs. 250',
    estTime: '15 mins',
    items: ['1x Grand Double Smash Burger', '1x Beirut Shawarma Wrap', '1x Large Fries'],
  });

  const [hasAcceptedCurrent, setHasAcceptedCurrent] = useState(false);

  const handleAcceptOrder = () => {
    setHasAcceptedCurrent(true);
    acceptRiderDelivery(orders[0]?.id || 'ord-1');
  };

  const handleRejectOrder = () => {
    showToast('Delivery request rejected. Finding next rider.', 'info');
  };

  const handleMarkDelivered = () => {
    if (orders[0]) {
      advanceOrderStatus(orders[0].id, 'delivered');
    }
    setHasAcceptedCurrent(false);
    showToast('Delivery completed successfully! Rs. 250 added to wallet.', 'success');
  };

  return (
    <div className="py-8 bg-stone-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Rider Top Status Banner */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500 text-stone-950 flex items-center justify-center font-black text-xl shadow-lg">
              <Bike className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-white">
                  Rashid Khan (Rider #81)
                </h1>
                <span
                  className={`text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    isRiderOnline
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'bg-stone-700 text-stone-400'
                  }`}
                >
                  {isRiderOnline ? '● Online & Ready' : '○ Offline'}
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                Honda 125 (LEZ-7781) • Rating: ★ 4.9 (1,240 deliveries)
              </p>
            </div>
          </div>

          {/* Toggle Online/Offline Switch */}
          <button
            onClick={() => {
              setIsRiderOnline(!isRiderOnline);
              showToast(
                !isRiderOnline ? 'You are now ONLINE to receive orders' : 'You are now OFFLINE',
                !isRiderOnline ? 'success' : 'info'
              );
            }}
            className={`px-5 py-3 rounded-2xl font-black text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
              isRiderOnline
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            <Power className="w-4 h-4" />
            <span>{isRiderOnline ? 'Go Offline' : 'Go Online'}</span>
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
            <div className="text-xs text-stone-600 font-bold mb-1">Today's Earnings</div>
            <div className="text-2xl font-black text-stone-900">
              Rs. {riderEarningsToday}
            </div>
            <span className="text-[11px] text-emerald-600 font-semibold">+Tips included</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
            <div className="text-xs text-stone-600 font-bold mb-1">Completed Deliveries</div>
            <div className="text-2xl font-black text-stone-900">
              {riderCompletedOrders} Trips
            </div>
            <span className="text-[11px] text-stone-600">Average 19 mins / trip</span>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-xs">
            <div className="text-xs text-stone-600 font-bold mb-1">Acceptance Rate</div>
            <div className="text-2xl font-black text-stone-900">
              98.5%
            </div>
            <span className="text-[11px] text-amber-700 font-semibold">Tier 1 Top Rider</span>
          </div>
        </div>

        {/* Main Interface: Incoming Request OR Active Turn-by-Turn Delivery */}
        {!isRiderOnline ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-xs space-y-3">
            <div className="w-16 h-16 rounded-full bg-stone-100 mx-auto flex items-center justify-center text-3xl">
              😴
            </div>
            <h3 className="text-lg font-bold text-stone-900">You are currently offline</h3>
            <p className="text-xs text-stone-600 max-w-sm mx-auto">
              Switch your status to online above to start receiving fast-food delivery alerts with instant bonus pay.
            </p>
          </div>
        ) : hasAcceptedCurrent ? (
          /* Active Navigation & Delivery Progress Screen */
          <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-stone-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <h3 className="text-lg font-black text-stone-900">
                  Active Delivery in Progress • #{pendingIncomingRequest.orderNumber}
                </h3>
              </div>
              <span className="text-xs font-bold bg-amber-100 text-amber-900 px-3 py-1 rounded-full">
                Trip Fee: {pendingIncomingRequest.estEarnings}
              </span>
            </div>

            {/* Turn by turn steps */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Pickup & Drop Details */}
              <div className="space-y-4">
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
                  <div className="flex items-center gap-2 text-xs font-bold text-stone-700 mb-1">
                    <span className="text-base">🏪</span>
                    <span>1. Pickup Location (Cooked & Ready):</span>
                  </div>
                  <p className="text-xs font-semibold text-stone-900">
                    {pendingIncomingRequest.restaurant}
                  </p>
                </div>

                <div className="p-4 bg-red-50/60 rounded-2xl border border-red-200">
                  <div className="flex items-center gap-2 text-xs font-bold text-red-800 mb-1">
                    <span className="text-base">📍</span>
                    <span>2. Customer Dropoff Destination:</span>
                  </div>
                  <p className="text-xs font-bold text-stone-900">
                    {pendingIncomingRequest.customerAddress}
                  </p>
                  <p className="text-xs text-stone-700 mt-1">
                    Customer: <strong>{pendingIncomingRequest.customerName}</strong>
                  </p>
                </div>

                {/* Call Customer Button */}
                <a
                  href={`tel:${pendingIncomingRequest.customerPhone}`}
                  className="w-full bg-stone-900 hover:bg-black text-white font-bold py-3 rounded-2xl text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>Call Customer ({pendingIncomingRequest.customerPhone})</span>
                </a>
              </div>

              {/* Simulated Navigation Map */}
              <div className="relative h-60 bg-stone-900 rounded-2xl overflow-hidden border border-stone-800 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full opacity-30">
                  <pattern id="rider-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#4b5563" strokeWidth="1" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#rider-grid)" />
                </svg>

                <div className="text-center z-10 space-y-2">
                  <Navigation className="w-10 h-10 text-amber-400 mx-auto animate-pulse" />
                  <div className="text-sm font-extrabold text-white">
                    GPS Turn-by-Turn Active
                  </div>
                  <div className="text-xs text-stone-300">
                    In 300m, turn right onto Main Boulevard
                  </div>
                </div>

                <div className="absolute bottom-2 left-2 right-2 bg-stone-950/90 text-white text-[11px] p-2 rounded-xl flex justify-between">
                  <span>Speed: 34 km/h</span>
                  <span className="text-emerald-400 font-bold">ETA: 6 Mins remaining</span>
                </div>
              </div>

            </div>

            {/* Complete Delivery Button */}
            <div className="pt-2">
              <button
                onClick={handleMarkDelivered}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-4 px-6 rounded-2xl shadow-xl shadow-emerald-600/20 active:scale-95 transition-all text-base flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-5 h-5" />
                <span>Mark Food as Delivered to Customer</span>
              </button>
            </div>
          </div>
        ) : (
          /* Incoming Delivery Request Alert Box */
          <div className="bg-white rounded-3xl p-6 border-2 border-red-500 shadow-2xl space-y-5 animate-in slide-in-from-bottom-2">
            <div className="flex items-center justify-between bg-red-50 p-3 rounded-2xl">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-600 animate-ping" />
                <span className="text-xs font-black text-red-700 uppercase tracking-wider">
                  🔥 New Incoming Delivery Request
                </span>
              </div>
              <span className="text-xs font-extrabold text-stone-900">
                Order #{pendingIncomingRequest.orderNumber}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-stone-50 rounded-2xl space-y-1">
                <div className="text-stone-600 font-bold">Pickup Hub:</div>
                <div className="font-extrabold text-stone-900">{pendingIncomingRequest.restaurant}</div>
              </div>

              <div className="p-3.5 bg-stone-50 rounded-2xl space-y-1">
                <div className="text-stone-600 font-bold">Delivery Dropoff:</div>
                <div className="font-extrabold text-stone-900">{pendingIncomingRequest.customerAddress}</div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-stone-900 text-white rounded-2xl">
              <div>
                <div className="text-[11px] text-stone-400">Total Payout for trip:</div>
                <div className="text-2xl font-black text-amber-400">
                  {pendingIncomingRequest.estEarnings}
                </div>
              </div>
              <div className="text-right text-xs">
                <div>Distance: <strong>{pendingIncomingRequest.distance}</strong></div>
                <div className="text-stone-400">Est. Time: {pendingIncomingRequest.estTime}</div>
              </div>
            </div>

            {/* Accept / Decline CTA Buttons */}
            <div className="grid grid-cols-2 gap-4 pt-1">
              <button
                onClick={handleRejectOrder}
                className="py-3.5 rounded-2xl border border-stone-300 font-extrabold text-xs text-stone-700 hover:bg-stone-100 transition-colors flex items-center justify-center gap-1.5"
              >
                <XCircle className="w-4 h-4 text-stone-600" />
                <span>Decline Request</span>
              </button>

              <button
                onClick={handleAcceptOrder}
                className="py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-black text-sm transition-all shadow-lg shadow-red-600/30 active:scale-95 flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Accept Delivery</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
