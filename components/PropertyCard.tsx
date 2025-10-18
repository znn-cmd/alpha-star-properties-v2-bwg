'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { IoBedOutline, IoResizeOutline } from 'react-icons/io5';
import { HiLocationMarker } from 'react-icons/hi';
import { formatPrice } from '@/lib/utils';

interface PropertyCardProps {
  property: {
    id: string;
    slug: string;
    title: { en: string; ru: string };
    description?: { en: string; ru: string };
    price: number;
    area: number;
    bedrooms: number;
    location: string;
    type: string;
    images: string[];
    category: string;
  };
  locale: string;
}

export default function PropertyCard({ property, locale }: PropertyCardProps) {
  const t = useTranslations('property');
  const tCommon = useTranslations('common');

  const title = property.title[locale as 'en' | 'ru'];
  const isPricePerYear = property.category === 'rent';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white b-radius overflow-hidden border border-neutral hover:border-secondary hover:shadow-xl transition-all duration-300"
    >
      <Link href={`/${locale}/property/${property.slug}`}>
        <div className="relative h-64 overflow-hidden bg-light">
          <Image
            src={property.images[0]}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            {property.type}
          </div>
          {property.category === 'rent' && (
            <div className="absolute top-4 left-4 bg-green/90 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
              For Rent
            </div>
          )}
        </div>
      </Link>

      <div className="p-6">
        <Link href={`/${locale}/property/${property.slug}`}>
          <h3 className="text-lg font-bold text-primary mb-3 group-hover:text-secondary transition-colors line-clamp-2 uppercase tracking-wide">
            {title}
          </h3>
        </Link>

        <div className="flex items-center gap-2 text-subtext mb-4">
          <HiLocationMarker className="text-secondary flex-shrink-0" size={16} />
          <span className="text-sm line-clamp-1">{property.location}</span>
        </div>

        <div className="flex items-center gap-6 mb-5 pb-5 border-b border-neutral">
          <div className="flex items-center gap-2 text-primary">
            <IoBedOutline size={20} className="text-subtext" />
            <span className="text-sm font-medium">
              {property.bedrooms > 0 ? `${property.bedrooms} ${t('bedrooms')}` : 'Studio'}
            </span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <IoResizeOutline size={20} className="text-subtext" />
            <span className="text-sm font-medium">{property.area} {tCommon('sqm')}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-subtext uppercase tracking-wider mb-1">Price from</p>
            <div className="text-xl font-bold text-primary">
              {formatPrice(property.price, locale)}
            </div>
            {isPricePerYear && (
              <div className="text-xs text-subtext mt-0.5">per year</div>
            )}
          </div>
          <Link
            href={`/${locale}/property/${property.slug}`}
            className="btn btn-primary text-sm group/btn"
          >
            {t('viewDetails')}
            <svg 
              className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

