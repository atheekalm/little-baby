import React from 'react';
import { ViewMode } from '../types';

interface ProductSkeletonProps {
  viewMode: ViewMode;
}

export const ProductSkeleton: React.FC<ProductSkeletonProps> = ({ viewMode }) => {
  if (viewMode === 'list') {
    return (
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 animate-pulse">
        <div className="w-full sm:w-48 aspect-square bg-gray-200 rounded-xl"></div>
        <div className="flex-1 py-2 flex flex-col justify-between">
          <div>
            <div className="flex gap-2 mb-4">
              <div className="h-4 w-16 bg-gray-200 rounded"></div>
              <div className="h-4 w-16 bg-gray-200 rounded"></div>
            </div>
            <div className="h-6 w-3/4 bg-gray-200 rounded mb-2"></div>
          </div>
          <div className="flex justify-between items-center mt-4">
            <div className="h-6 w-24 bg-gray-200 rounded"></div>
            <div className="h-10 w-32 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 h-full flex flex-col animate-pulse">
      <div className="aspect-[4/5] bg-gray-200"></div>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex gap-2 mb-3">
          <div className="h-3 w-12 bg-gray-200 rounded"></div>
          <div className="h-3 w-12 bg-gray-200 rounded"></div>
        </div>
        <div className="h-4 w-3/4 bg-gray-200 rounded mb-4"></div>
        <div className="mt-auto flex items-center justify-between">
          <div className="h-5 w-20 bg-gray-200 rounded"></div>
          <div className="h-9 w-9 bg-gray-200 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};
