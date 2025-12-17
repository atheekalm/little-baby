import React from 'react';
import { Search, Heart, ShoppingBag } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  wishlistCount: number;
  toggleWishlistModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  searchTerm, 
  onSearchChange, 
  wishlistCount,
  toggleWishlistModal
}) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="bg-rose-100 p-2 rounded-xl text-rose-500">
              <ShoppingBag size={24} strokeWidth={2.5} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
              Little <span className="text-rose-400">Baby</span>
            </h1>
          </div>

          {/* Search Bar */}
          <div className="w-full md:max-w-md relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400 group-focus-within:text-rose-400 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search cute clothes..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-full leading-5 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all duration-300 sm:text-sm shadow-inner"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center">
            <button 
              onClick={toggleWishlistModal}
              className="relative p-2.5 rounded-full hover:bg-rose-50 text-gray-500 hover:text-rose-500 transition-all duration-200 active:scale-95"
              aria-label="Wishlist"
            >
              <Heart size={24} />
              {wishlistCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-rose-500 rounded-full shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
