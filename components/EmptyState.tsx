import React from 'react';
import { PackageOpen } from 'lucide-react';

interface EmptyStateProps {
  resetFilters: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ resetFilters }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="bg-gray-50 p-6 rounded-full mb-6 animate-bounce">
        <PackageOpen size={48} className="text-gray-300" />
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-2">No items found</h3>
      <p className="text-gray-500 max-w-xs mb-8">
        We couldn't find any clothing or shoes matching your current filters.
      </p>
      <button
        onClick={resetFilters}
        className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg active:scale-95"
      >
        Clear all filters
      </button>
    </div>
  );
};
