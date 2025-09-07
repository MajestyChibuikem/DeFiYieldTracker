import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { useStore } from '@/store/useStore'
import { formatCurrency, formatPercentage } from '@/lib/utils'

export const PortfolioOverview: React.FC = () => {
  const { totalValue, change24h, change24hPercent } = useStore()

  const isPositive = change24h >= 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Total Portfolio Value */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <GlassCard variant="elevated" className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-primary-500/20 rounded-xl mb-4 mx-auto">
            <DollarSign className="w-6 h-6 text-primary-400" />
          </div>
          <h3 className="text-white/60 text-sm font-medium mb-2">Total Value</h3>
          <p className="text-3xl font-bold text-white mb-2">
            {formatCurrency(totalValue)}
          </p>
          <div className="flex items-center justify-center space-x-1">
            {isPositive ? (
              <TrendingUp className="w-4 h-4 text-success-500" />
            ) : (
              <TrendingDown className="w-4 h-4 text-error-500" />
            )}
            <span className={`text-sm font-medium ${isPositive ? 'text-success-500' : 'text-error-500'}`}>
              {formatCurrency(Math.abs(change24h))}
            </span>
          </div>
        </GlassCard>
      </motion.div>

      {/* 24h Change */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <GlassCard variant="elevated" className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-secondary-500/20 rounded-xl mb-4 mx-auto">
            <Percent className="w-6 h-6 text-secondary-400" />
          </div>
          <h3 className="text-white/60 text-sm font-medium mb-2">24h Change</h3>
          <p className={`text-3xl font-bold mb-2 ${isPositive ? 'text-success-500' : 'text-error-500'}`}>
            {isPositive ? '+' : ''}{formatPercentage(change24hPercent)}
          </p>
          <p className="text-sm text-white/60">
            {isPositive ? 'Gained' : 'Lost'} today
          </p>
        </GlassCard>
      </motion.div>

      {/* Active Positions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard variant="elevated" className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-success-500/20 rounded-xl mb-4 mx-auto">
            <TrendingUp className="w-6 h-6 text-success-400" />
          </div>
          <h3 className="text-white/60 text-sm font-medium mb-2">Active Positions</h3>
          <p className="text-3xl font-bold text-white mb-2">12</p>
          <p className="text-sm text-white/60">
            Across 4 protocols
          </p>
        </GlassCard>
      </motion.div>

      {/* Average APY */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard variant="elevated" className="text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-warning-500/20 rounded-xl mb-4 mx-auto">
            <Percent className="w-6 h-6 text-warning-400" />
          </div>
          <h3 className="text-white/60 text-sm font-medium mb-2">Avg APY</h3>
          <p className="text-3xl font-bold text-white mb-2">8.45%</p>
          <p className="text-sm text-white/60">
            +2.1% this week
          </p>
        </GlassCard>
      </motion.div>
    </div>
  )
}
