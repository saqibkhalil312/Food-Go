import React from 'react';
import { Home, Utensils, Clock, User, ShoppingBag, LayoutDashboard, Bike } from 'lucide-react';
import { useFoodGo } from '../context/FoodGoContext';
import { PageView } from '../types/food';

export const MobileBottomNav: React.FC = () => {
  const { activePage, setActivePage, cart, setIsCartOpen } = useFoodGo();

  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const navItems: { id: PageView; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'menu', label: 'Menu', icon: <Utensils className="w-5 h-5" /> },
    { id: 'tracking', label: 'Track', icon: <Clock className="w-5 h-5" /> },
    { id: 'profile', label: 'Account', icon: <User className="w-5 h-5" /> },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-lg border-t border-stone-200 lg:hidden shadow-lg pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
                isActive ? 'text-red-600 font-bold scale-105' : 'text-stone-600 hover:text-stone-800'
              }`}
            >
              <div className="relative">
                {item.icon}
                {item.id === 'tracking' && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                )}
              </div>
              <span className="text-[10px] mt-0.5">{item.label}</span>
            </button>
          );
        })}

        {/* Floating Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          className="flex flex-col items-center justify-center flex-1 py-1 text-red-600 font-bold"
        >
          <div className="relative bg-red-600 text-white p-2 rounded-full shadow-md -mt-4 ring-4 ring-white">
            <ShoppingBag className="w-4 h-4" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-400 text-stone-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {totalCartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 text-stone-700 font-bold">Cart</span>
        </button>
      </div>
    </div>
  );
};
