import React from 'react';
import { FoodGoProvider, useFoodGo } from './context/FoodGoContext';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ItemCustomizerModal } from './components/ItemCustomizerModal';
import { LocationPickerModal } from './components/LocationPickerModal';
import { RestaurantDetailModal } from './components/RestaurantDetailModal';

// Views
import { HomeView } from './views/HomeView';
import { MenuView } from './views/MenuView';
import { CheckoutView } from './views/CheckoutView';
import { OrderTrackingView } from './views/OrderTrackingView';
import { UserProfileView } from './views/UserProfileView';
import { AdminDashboardView } from './views/AdminDashboardView';
import { RiderPanelView } from './views/RiderPanelView';

import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const AppContent: React.FC = () => {
  const { activePage, toasts, removeToast } = useFoodGo();

  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return <HomeView />;
      case 'menu':
        return <MenuView />;
      case 'checkout':
        return <CheckoutView />;
      case 'tracking':
        return <OrderTrackingView />;
      case 'profile':
        return <UserProfileView />;
      case 'admin':
        return <AdminDashboardView />;
      case 'rider':
        return <RiderPanelView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col font-sans selection:bg-red-500 selection:text-white">
      {/* Sticky Header */}
      <Navbar />

      {/* Main View Body */}
      <main className="flex-1">
        {renderActiveView()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile-Only Bottom Navigation */}
      <MobileBottomNav />

      {/* Shopping Cart Drawer */}
      <CartDrawer />

      {/* Item Customizer Modal (Size, Spice, Add-ons) */}
      <ItemCustomizerModal />

      {/* Location Picker & City Selector Modal */}
      <LocationPickerModal />

      {/* Restaurant / Pizza Shop Detail Modal */}
      <RestaurantDetailModal />

      {/* Global Toast Notification System */}
      <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-3.5 rounded-2xl shadow-xl border flex items-center justify-between gap-3 text-xs font-bold animate-in slide-in-from-right duration-200 ${
              toast.type === 'success'
                ? 'bg-stone-900 text-white border-stone-800'
                : toast.type === 'error'
                ? 'bg-red-600 text-white border-red-700'
                : toast.type === 'warning'
                ? 'bg-amber-500 text-stone-950 border-amber-600'
                : 'bg-stone-800 text-white border-stone-700'
            }`}
          >
            <div className="flex items-center gap-2">
              {toast.type === 'success' && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
              {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-white shrink-0" />}
              {toast.type === 'info' && <Info className="w-4 h-4 text-amber-400 shrink-0" />}
              <span>{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-full text-stone-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <FoodGoProvider>
      <AppContent />
    </FoodGoProvider>
  );
}
