import React from 'react';
import { FilterState, ViewMode } from '../types';
import { LayoutGrid, List, SlidersHorizontal, ChevronDown } from 'lucide-react';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (key: keyof FilterState, value: any) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  viewMode,
  onViewModeChange,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
        
        {/* Filter Groups */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-center lg:justify-start">
          
          <div className="flex items-center gap-2 text-gray-400 mr-2">
            <SlidersHorizontal size={18} />
            <span className="text-sm font-medium hidden sm:inline">Filters:</span>
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={filters.category}
              onChange={(e) => onFilterChange('category', e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2 pl-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-rose-300 text-sm font-medium cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <option value="all">All Categories</option>
              <option value="clothes">Clothes</option>
              <option value="shoes">Shoes</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <ChevronDown size={14} />
            </div>
          </div>

          {/* Age Filter */}
          <div className="relative">
            <select
              value={filters.age}
              onChange={(e) => onFilterChange('age', e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2 pl-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-rose-300 text-sm font-medium cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <option value="all">All Ages</option>
              <option value="0-1">0-1 Years</option>
              <option value="1-2">1-2 Years</option>
              <option value="2-3">2-3 Years</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <ChevronDown size={14} />
            </div>
          </div>

          {/* Availability Filter */}
          <div className="relative">
            <select
              value={filters.status}
              onChange={(e) => onFilterChange('status', e.target.value)}
              className="appearance-none bg-gray-50 border border-gray-200 text-gray-700 py-2 pl-4 pr-8 rounded-xl leading-tight focus:outline-none focus:bg-white focus:border-rose-300 text-sm font-medium cursor-pointer hover:bg-gray-100 transition-colors"
            >
              <option value="all">All Status</option>
              <option value="available">Available</option>
              <option value="sold-out">Sold Out</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {/* View Toggles & Sort */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-center lg:justify-end border-t lg:border-t-0 pt-4 lg:pt-0 border-gray-100">
          
          {/* Sort */}
          <div className="relative">
             <select
              value={filters.sort}
              onChange={(e) => onFilterChange('sort', e.target.value)}
              className="appearance-none bg-white border border-gray-200 text-gray-700 py-2 pl-4 pr-8 rounded-xl leading-tight focus:outline-none focus:border-rose-300 text-sm font-medium cursor-pointer hover:border-gray-300 transition-colors"
            >
              <option value="newest">Newest First</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
              <ChevronDown size={14} />
            </div>
          </div>

          <div className="h-6 w-px bg-gray-200 mx-1"></div>

          <div className="flex bg-gray-100 p-1 rounded-xl">
            <button
              onClick={() => onViewModeChange('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'grid'
                  ? 'bg-white text-rose-500 shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              aria-label="Grid View"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => onViewModeChange('list')}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === 'list'
                  ? 'bg-white text-rose-500 shadow-sm'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
              aria-label="List View"
            >
              <List size={18} />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
