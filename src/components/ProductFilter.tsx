import { Search, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, type ProductCategory } from '../data/products';

export type CategoryFilterValue = 'All' | ProductCategory;

interface ProductFilterProps {
  selectedCategory: CategoryFilterValue;
  onCategoryChange: (category: CategoryFilterValue) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  totalCount: number;
  filteredCount: number;
}

export function ProductFilter({
  selectedCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
}: ProductFilterProps) {
  const tabs: CategoryFilterValue[] = ['All', ...PRODUCT_CATEGORIES];

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Sleek dark segmented category control */}
        <div
          role="tablist"
          aria-label="Filter glass products by category"
          className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0B101A] border border-white/10"
        >
          {tabs.map((tab) => {
            const active = selectedCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab)}
                className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#38BDF8] text-[#05070B] font-semibold'
                    : 'text-[#9AA8BC] hover:text-[#F4F7FB] hover:bg-white/[0.05]'
                }`}
              >
                {tab === 'All' ? 'All Products' : tab}
              </button>
            );
          })}
        </div>

        {/* Obsidian Search Input */}
        <div className="relative w-full lg:w-84">
          <Search
            className="w-4 h-4 text-[#38BDF8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search glass products or applications..."
            aria-label="Search glass products"
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#0B101A] border border-white/12 text-sm text-[#F4F7FB] placeholder:text-[#6E7E94] focus:outline-none focus:border-[#38BDF8] transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#9AA8BC] hover:text-[#38BDF8]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#9AA8BC] border-b border-white/[0.08] pb-3.5">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-[#38BDF8]">{filteredCount}</span> of{' '}
          <span className="font-semibold text-[#F4F7FB]">{totalCount}</span> catalogue items
        </p>
        {(selectedCategory !== 'All' || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All');
              onSearchChange('');
            }}
            className="font-semibold text-[#38BDF8] hover:text-white transition-colors"
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
}
