import React, { useState, useEffect, useMemo } from 'react';
import { MOCK_PRODUCTS } from './constants';
import { FilterState, Product, ViewMode } from './types';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { ProductCard } from './components/ProductCard';
import { EmptyState } from './components/EmptyState';
import { ProductSkeleton } from './components/ProductSkeleton';
import { X, Heart } from 'lucide-react';

export default function App() {
  const [products] = useState<Product[]>(MOCK_PRODUCTS);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  
  // Filter State
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'all',
    age: 'all',
    status: 'all',
    sort: 'newest'
  });

  // Wishlist State (Local Storage)
  const [wishlist, setWishlist] = useState<number[]>(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const toggleFavorite = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q));
    }

    // Category
    if (filters.category !== 'all') {
      result = result.filter(p => p.category === filters.category);
    }

    // Age
    if (filters.age !== 'all') {
      result = result.filter(p => p.age === filters.age);
    }

    // Status
    if (filters.status !== 'all') {
      if (filters.status === 'available') result = result.filter(p => p.available);
      if (filters.status === 'sold-out') result = result.filter(p => !p.available);
    }

    // Sort
    if (filters.sort === 'price-low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sort === 'price-high-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sort === 'newest') {
      // Assuming higher ID is newer for this mock
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [products, filters]);

  const resetFilters = () => {
    setFilters({
      search: '',
      category: 'all',
      age: 'all',
      status: 'all',
      sort: 'newest'
    });
  };

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen bg-gray-50">
      
      <Header 
        searchTerm={filters.search}
        onSearchChange={(val) => handleFilterChange('search', val)}
        wishlistCount={wishlist.length}
        toggleWishlistModal={() => setIsWishlistOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">New Arrivals</h2>
          <p className="text-gray-500">Discover the cutest collection for your little ones.</p>
        </div>

        <FilterBar 
          filters={filters}
          onFilterChange={handleFilterChange}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
        />

        {/* Product Grid */}
        {isLoading ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
            : "flex flex-col gap-4"
          }>
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <ProductSkeleton key={i} viewMode={viewMode} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className={viewMode === 'grid' 
            ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" 
            : "flex flex-col gap-4"
          }>
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                viewMode={viewMode}
                isFavorite={wishlist.includes(product.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <EmptyState resetFilters={resetFilters} />
        )}
      </main>

      {/* Wishlist Modal Overlay */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-[60] overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setIsWishlistOpen(false)}></div>
          
          <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
            <div className="relative w-screen max-w-md">
              <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                  <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Heart className="text-rose-500 fill-current" size={24} />
                    My Wishlist
                  </h2>
                  <button 
                    onClick={() => setIsWishlistOpen(false)}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="flex-1 p-6">
                  {wishlistProducts.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center">
                      <Heart size={48} className="text-gray-200 mb-4" />
                      <p className="text-gray-500">Your wishlist is empty.</p>
                      <button 
                        onClick={() => setIsWishlistOpen(false)}
                        className="mt-4 text-rose-500 font-bold hover:underline"
                      >
                        Start Shopping
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {wishlistProducts.map(product => (
                        <div key={product.id} className="flex gap-4">
                          <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-gray-200">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex flex-1 flex-col">
                            <div>
                              <div className="flex justify-between text-base font-medium text-gray-900">
                                <h3>{product.name}</h3>
                                <p className="ml-4">Rs {product.price}</p>
                              </div>
                            </div>
                            <div className="flex flex-1 items-end justify-between text-sm">
                              <p className={`font-medium ${product.available ? 'text-green-600' : 'text-red-500'}`}>
                                {product.available ? 'In Stock' : 'Out of Stock'}
                              </p>
                              <button
                                type="button"
                                onClick={() => toggleFavorite(product.id)}
                                className="font-medium text-rose-500 hover:text-rose-400"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
