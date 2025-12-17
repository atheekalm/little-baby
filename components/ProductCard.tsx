import React from 'react';
import { Product, ViewMode } from '../types';
import { Heart, MessageCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  viewMode: ViewMode;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  viewMode,
  isFavorite,
  onToggleFavorite,
}) => {
  const handleWhatsAppOrder = () => {
    const message = `Hi Little Baby, I want to order: ${product.name} – Price: Rs ${product.price}`;
    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const isSoldOut = !product.available;

  if (viewMode === 'list') {
    return (
      <div className={`group bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row gap-4 sm:gap-6 ${isSoldOut ? 'opacity-75 grayscale-[0.5]' : ''}`}>
        <div className="relative w-full sm:w-48 aspect-square flex-shrink-0 overflow-hidden rounded-xl">
           <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {product.badge && (
             <div className="absolute top-2 left-2 bg-white/90 backdrop-blur text-rose-500 text-xs font-bold px-2 py-1 rounded-full shadow-sm">
               {product.badge}
             </div>
          )}
           {!product.available && (
            <div className="absolute inset-0 bg-gray-900/40 flex items-center justify-center">
              <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold">Sold Out</span>
            </div>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between py-1">
          <div>
            <div className="flex justify-between items-start">
              <div>
                 <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-2">
                  {product.category}
                </span>
                <span className="inline-block ml-2 px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-[10px] font-bold uppercase tracking-wider mb-2">
                  Age: {product.age}
                </span>
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-rose-500 transition-colors">
                  {product.name}
                </h3>
              </div>
              <button
                onClick={() => onToggleFavorite(product.id)}
                className={`p-2 rounded-full transition-all ${
                  isFavorite ? 'text-rose-500 bg-rose-50' : 'text-gray-300 hover:bg-gray-50'
                }`}
              >
                <Heart size={20} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
          
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xl font-bold text-gray-900">
              Rs {product.price.toLocaleString()}
            </span>
            <button
              onClick={handleWhatsAppOrder}
              disabled={!product.available}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                product.available
                  ? 'bg-green-500 text-white hover:bg-green-600 shadow-md hover:shadow-lg active:scale-95'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <MessageCircle size={18} />
              {product.available ? 'Order via WhatsApp' : 'Out of Stock'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Grid View
  return (
    <div className={`group bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full flex flex-col ${isSoldOut ? 'opacity-75' : ''}`}>
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ${isSoldOut ? 'grayscale' : ''}`}
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
           {product.badge && (
            <span className="bg-white/90 backdrop-blur-sm text-rose-500 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              {product.badge}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm shadow-sm transition-all duration-300 ${
            isFavorite 
            ? 'bg-rose-500 text-white' 
            : 'bg-white/80 text-gray-400 hover:text-rose-500 hover:bg-white'
          }`}
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Overlay for Sold Out */}
        {!product.available && (
          <div className="absolute inset-0 bg-gray-900/30 backdrop-blur-[2px] flex items-center justify-center">
             <span className="bg-white text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-lg transform -rotate-3 border border-gray-200">
               Sold Out
             </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex gap-2 mb-2">
          <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
            {product.category}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-wider">
            {product.age} Yrs
          </span>
        </div>
        
        <h3 className="text-base font-bold text-gray-800 mb-1 leading-snug group-hover:text-rose-500 transition-colors">
          {product.name}
        </h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-slate-800">
            Rs {product.price.toLocaleString()}
          </span>
          <button
            onClick={handleWhatsAppOrder}
            disabled={!product.available}
            className={`flex items-center justify-center p-2.5 rounded-xl transition-all ${
              product.available
                ? 'bg-green-100 text-green-600 hover:bg-green-500 hover:text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
            title="Order on WhatsApp"
          >
            <MessageCircle size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
