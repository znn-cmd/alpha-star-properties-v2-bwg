'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';

interface LeadFormProps {
  title?: string;
  subtitle?: string;
}

export default function LeadForm({ title, subtitle }: LeadFormProps) {
  const t = useTranslations('contact.form');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          page_url: window.location.href,
          source: 'ALPHA STAR Website',
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }

    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-light-section b-radius border border-neutral p-8 lg:p-10"
    >
      {title && (
        <div className="mb-8">
          <h3 className="text-2xl lg:text-3xl font-bold text-primary mb-3 uppercase tracking-wide">{title}</h3>
          {subtitle && <p className="text-subtext text-sm">{subtitle}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('name')}
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
            placeholder="Your name"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('email')}
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
            placeholder="your.email@example.com"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('phone')}
          </label>
          <input
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none"
            placeholder="+971 XX XXX XXXX"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-primary mb-2 uppercase tracking-wider">
            {t('message')}
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 bg-white border border-neutral rounded-lg focus:ring-2 focus:ring-secondary focus:border-secondary transition-all outline-none resize-none"
            placeholder="Tell us about your requirements..."
          />
        </div>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {status === 'loading' ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {t('sending')}
            </span>
          ) : (
            <>
              {t('send')}
              <svg 
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>

        {status === 'success' && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-green/10 border border-green rounded-lg text-green text-sm font-medium"
          >
            ✓ {t('success')}
          </motion.div>
        )}

        {status === 'error' && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm font-medium"
          >
            ✗ {t('error')}
          </motion.div>
        )}
      </form>
    </motion.div>
  );
}

