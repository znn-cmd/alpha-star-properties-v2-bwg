'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { HiTrendingUp, HiCash, HiChartBar } from 'react-icons/hi';
import { formatNumber } from '@/lib/utils';

interface AnalyticsDashboardProps {
  overview: {
    avgPrice: number;
    volume: number;
    growth: number;
  };
  areas: Array<{
    name: string;
    avgPrice: number;
    volume: number;
    growth: number;
  }>;
  developers: Array<{
    name: string;
    properties: number;
    volume: number;
  }>;
  priceTrends: any[];
  volumeData: any[];
}

export default function AnalyticsDashboard({
  overview,
  areas,
  developers,
  priceTrends,
  volumeData,
}: AnalyticsDashboardProps) {
  const t = useTranslations('analytics');
  const tCommon = useTranslations('common');

  return (
    <div id="analytics-dashboard" className="space-y-8">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-secondary to-gold-hover b-radius p-8 text-white border border-secondary/20 hover:shadow-xl transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <HiCash size={40} className="opacity-90" />
            <div className="text-3xl font-bold tracking-tight">
              {formatNumber(overview.avgPrice)}
            </div>
          </div>
          <h3 className="text-base font-bold uppercase tracking-wider mb-1">{t('avgPrice')}</h3>
          <p className="text-sm opacity-90 uppercase tracking-wide">{tCommon('aed')}/{tCommon('sqm')}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-green to-green-hover b-radius p-8 text-white border border-green/20 hover:shadow-xl transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <HiChartBar size={40} className="opacity-90" />
            <div className="text-3xl font-bold tracking-tight">
              {formatNumber(overview.volume)}
            </div>
          </div>
          <h3 className="text-base font-bold uppercase tracking-wider mb-1">{t('volume')}</h3>
          <p className="text-sm opacity-90 uppercase tracking-wide">Transactions</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-primary to-primary/90 b-radius p-8 text-white border border-primary/20 hover:shadow-xl transition-all duration-300"
        >
          <div className="flex items-center justify-between mb-4">
            <HiTrendingUp size={40} className="opacity-90" />
            <div className="text-3xl font-bold tracking-tight">+{overview.growth}%</div>
          </div>
          <h3 className="text-base font-bold uppercase tracking-wider mb-1">{t('growth')}</h3>
          <p className="text-sm opacity-90 uppercase tracking-wide">Year-over-Year</p>
        </motion.div>
      </div>

      {/* Price Trends Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-light-section b-radius border border-neutral p-8"
      >
        <h3 className="text-xl font-bold text-primary mb-6 uppercase tracking-wide">{t('priceChart')}</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={priceTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eff1f1" />
            <XAxis dataKey="month" stroke="#777979" style={{ fontSize: '12px', fontWeight: '600' }} />
            <YAxis stroke="#777979" style={{ fontSize: '12px', fontWeight: '600' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #eff1f1', 
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600'
              }} 
            />
            <Legend wrapperStyle={{ fontSize: '12px', fontWeight: '600' }} />
            <Line
              type="monotone"
              dataKey="Downtown Dubai"
              stroke="#d3b98a"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="Dubai Marina"
              stroke="#1BA49A"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="Palm Jumeirah"
              stroke="#1e1e1e"
              strokeWidth={3}
            />
            <Line
              type="monotone"
              dataKey="Business Bay"
              stroke="#777979"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Volume Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-light-section b-radius border border-neutral p-8"
      >
        <h3 className="text-xl font-bold text-primary mb-6 uppercase tracking-wide">{t('volumeChart')}</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={volumeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#eff1f1" />
            <XAxis dataKey="month" stroke="#777979" style={{ fontSize: '12px', fontWeight: '600' }} />
            <YAxis stroke="#777979" style={{ fontSize: '12px', fontWeight: '600' }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #eff1f1', 
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '600'
              }} 
            />
            <Bar dataKey="volume" fill="#d3b98a" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Top Areas Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-light-section b-radius border border-neutral p-8"
      >
        <h3 className="text-xl font-bold text-primary mb-6 uppercase tracking-wide">{t('topAreas')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-neutral">
                <th className="text-left py-4 px-4 text-xs font-bold text-primary uppercase tracking-wider">
                  Area
                </th>
                <th className="text-right py-4 px-4 text-xs font-bold text-primary uppercase tracking-wider">
                  Avg Price (AED/sqm)
                </th>
                <th className="text-right py-4 px-4 text-xs font-bold text-primary uppercase tracking-wider">
                  Volume
                </th>
                <th className="text-right py-4 px-4 text-xs font-bold text-primary uppercase tracking-wider">
                  Growth (%)
                </th>
              </tr>
            </thead>
            <tbody>
              {areas.map((area, index) => (
                <tr key={index} className="border-b border-neutral hover:bg-white transition-colors">
                  <td className="py-4 px-4 font-semibold text-primary">{area.name}</td>
                  <td className="py-4 px-4 text-right font-semibold text-primary">
                    {formatNumber(area.avgPrice)}
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-primary">
                    {formatNumber(area.volume)}
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                        area.growth >= 15
                          ? 'bg-green/10 text-green border border-green'
                          : area.growth >= 10
                          ? 'bg-secondary/10 text-secondary border border-secondary'
                          : 'bg-neutral text-subtext border border-neutral'
                      }`}
                    >
                      +{area.growth}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Top Developers Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-light-section b-radius border border-neutral p-8"
      >
        <h3 className="text-xl font-bold text-primary mb-6 uppercase tracking-wide">{t('topDevelopers')}</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-neutral">
                <th className="text-left py-4 px-4 text-xs font-bold text-primary uppercase tracking-wider">
                  Developer
                </th>
                <th className="text-right py-4 px-4 text-xs font-bold text-primary uppercase tracking-wider">
                  Properties
                </th>
                <th className="text-right py-4 px-4 text-xs font-bold text-primary uppercase tracking-wider">
                  Sales Volume
                </th>
              </tr>
            </thead>
            <tbody>
              {developers.map((dev, index) => (
                <tr key={index} className="border-b border-neutral hover:bg-white transition-colors">
                  <td className="py-4 px-4 font-semibold text-primary">{dev.name}</td>
                  <td className="py-4 px-4 text-right font-semibold text-primary">
                    {formatNumber(dev.properties)}
                  </td>
                  <td className="py-4 px-4 text-right font-semibold text-primary">
                    {formatNumber(dev.volume)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

