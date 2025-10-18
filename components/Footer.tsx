'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { FaInstagram, FaWhatsapp, FaTelegram } from 'react-icons/fa';

interface FooterProps {
  locale: string;
}

export default function Footer({ locale }: FooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');

  const footerLinks = [
    { href: `/${locale}/buy`, label: tNav('buy') },
    { href: `/${locale}/rent`, label: tNav('rent') },
    { href: `/${locale}/sell`, label: tNav('sell') },
    { href: `/${locale}/services`, label: tNav('services') },
    { href: `/${locale}/journal`, label: tNav('journal') },
    { href: `/${locale}/analytics`, label: tNav('analytics') },
    { href: `/${locale}/about`, label: tNav('about') },
    { href: `/${locale}/contact`, label: tNav('contact') },
  ];

  const socialLinks = [
    { icon: FaInstagram, href: 'https://instagram.com/alphastar/', label: 'Instagram' },
    { icon: FaTelegram, href: 'https://t.me/alphastar', label: 'Telegram' },
    { icon: FaWhatsapp, href: 'https://wa.me/971521133555', label: 'WhatsApp' },
  ];

  return (
    <footer className="bg-white border-t border-neutral">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href={`/${locale}`} className="inline-block mb-4">
                   <div className="text-2xl font-bold text-primary">
                     <span className="tracking-tight">ALPHA STAR</span>
                     <span className="block text-xs font-normal text-subtext tracking-widest">REAL ESTATE</span>
                   </div>
            </Link>
            <p className="text-subtext text-sm mb-6">
              Top Brokers for Top People
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 border border-neutral hover:border-secondary hover:bg-secondary/5 rounded-full flex items-center justify-center transition-all duration-300 group"
                    aria-label={social.label}
                  >
                    <Icon size={18} className="text-primary group-hover:text-secondary transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links 1 */}
          <div>
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-3">
              {footerLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-subtext hover:text-secondary transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links 2 */}
          <div>
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 opacity-0">Links</h3>
            <ul className="space-y-3">
              {footerLinks.slice(4).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-subtext hover:text-secondary transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">Contact</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-subtext mb-1 uppercase tracking-wide">Our Office</p>
                <address className="text-sm text-primary not-italic">
                  Media City, Loft Offices<br />
                  Building 1, Dubai, UAE
                </address>
              </div>
              <div>
                <p className="text-xs text-subtext mb-1 uppercase tracking-wide">Telephone</p>
                <a 
                  href="tel:+971521133555" 
                  className="text-sm text-primary hover:text-secondary transition-colors duration-300"
                >
                  +971 52 11 33 555
                </a>
              </div>
              <div>
                <p className="text-xs text-subtext mb-1 uppercase tracking-wide">Email</p>
                <a 
                  href="mailto:ae@alphastar.com" 
                  className="text-sm text-primary hover:text-secondary transition-colors duration-300"
                >
                  ae@alphastar.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-neutral">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                   <p className="text-subtext text-xs">
                     © 2025 ALPHA STAR. {t('copyright')}
                   </p>
            <div className="flex gap-6">
              <Link
                href={`/${locale}/privacy-policy`}
                className="text-subtext hover:text-secondary text-xs transition-colors duration-300 uppercase tracking-wide"
              >
                {t('privacy')}
              </Link>
              <Link
                href={`/${locale}/terms`}
                className="text-subtext hover:text-secondary text-xs transition-colors duration-300 uppercase tracking-wide"
              >
                {t('terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

