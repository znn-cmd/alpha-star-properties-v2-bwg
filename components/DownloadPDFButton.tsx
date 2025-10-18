'use client';

import { useState } from 'react';
import { HiDownload } from 'react-icons/hi';
import { exportPropertyToPDF, exportAnalyticsToPDF, exportArticleToPDF } from '@/lib/pdf/export';

interface DownloadPDFButtonProps {
  type: 'property' | 'analytics' | 'article';
  data?: any;
  label: string;
  className?: string;
}

export default function DownloadPDFButton({
  type,
  data,
  label,
  className = '',
}: DownloadPDFButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      if (type === 'property' && data) {
        await exportPropertyToPDF(data.id, data.locale);
      } else if (type === 'analytics') {
        await exportAnalyticsToPDF();
      } else if (type === 'article' && data) {
        exportArticleToPDF(data);
      }
    } catch (error) {
      console.error('PDF export error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
           className={`btn btn-primary group disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      <HiDownload size={20} className="transition-transform duration-300 group-hover:translate-y-0.5" />
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Generating...
        </span>
      ) : label}
    </button>
  );
}

