'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

interface FilterOptions {
  type: string;
  bedrooms: string;
  location: string;
  priceRange: string;
  areaRange: string;
}

interface PropertyFilterBarProps {
  onFilter: (filters: FilterOptions) => void;
}

export default function PropertyFilterBar({ onFilter }: PropertyFilterBarProps) {
  const t = useTranslations('catalog.filters');

  const [filters, setFilters] = useState<FilterOptions>({
    type: '',
    bedrooms: '',
    location: '',
    priceRange: '',
    areaRange: '',
  });

  const propertyTypes = ['Apartment', 'Villa', 'Penthouse', 'Townhouse', 'Studio'];
  const bedroomOptions = ['Studio', '1', '2', '3', '4', '5+'];
  const locations = [
    'Downtown Dubai',
    'Dubai Marina',
    'Palm Jumeirah',
    'Business Bay',
    'Jumeirah Beach Residence',
    'Dubai Hills Estate',
    'Arabian Ranches',
  ];

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const handleApply = () => {
    onFilter(filters);
  };

  const handleReset = () => {
    const resetFilters = {
      type: '',
      bedrooms: '',
      location: '',
      priceRange: '',
      areaRange: '',
    };
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-light-section b-radius border border-neutral p-6 lg:p-8 mb-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {/* Type */}
        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('type')}
          </label>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none cursor-pointer"
          >
            <option value="">All Types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Bedrooms */}
        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('bedrooms')}
          </label>
          <select
            value={filters.bedrooms}
            onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none cursor-pointer"
          >
            <option value="">Any</option>
            {bedroomOptions.map((bed) => (
              <option key={bed} value={bed}>
                {bed}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('location')}
          </label>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none cursor-pointer"
          >
            <option value="">All Locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('price')}
          </label>
          <select
            value={filters.priceRange}
            onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none cursor-pointer"
          >
            <option value="">Any Price</option>
            <option value="0-1000000">Up to 1M AED</option>
            <option value="1000000-3000000">1M - 3M AED</option>
            <option value="3000000-5000000">3M - 5M AED</option>
            <option value="5000000-10000000">5M - 10M AED</option>
            <option value="10000000+">10M+ AED</option>
          </select>
        </div>

        {/* Area Range */}
        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('area')} (sqm)
          </label>
          <select
            value={filters.areaRange}
            onChange={(e) => handleFilterChange('areaRange', e.target.value)}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none cursor-pointer"
          >
            <option value="">Any Size</option>
            <option value="0-100">Up to 100 sqm</option>
            <option value="100-200">100 - 200 sqm</option>
            <option value="200-400">200 - 400 sqm</option>
            <option value="400+">400+ sqm</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleApply}
          className="flex-1 btn btn-primary group"
        >
          {t('apply')}
          <svg 
            className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button
          onClick={handleReset}
          className="px-8 btn btn-outline"
        >
          {t('reset')}
        </button>
      </div>
    </motion.div>
  );
}

