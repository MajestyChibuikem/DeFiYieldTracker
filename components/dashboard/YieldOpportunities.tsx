import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, Shield, Zap, ArrowRight } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { formatAPY, formatCurrency } from '@/lib/utils'
import type { YieldOpportunity } from '@/types'

const mockOpportunities: YieldOpportunity[] = [
  {
    id: '1',
    protocol: 'Aave V3',
    token: 'USDC',
    apy: 4.2,
    tvl: 2500000000,
    risk: 'low',
    description: 'Stable lending with high liquidity',
    protocolIcon: '/aave-icon.png',
  },
  {
    id: '2',
    protocol: 'Uniswap V3',
    token: 'ETH/USDC',
    apy: 18.5,
    tvl: 1500000000,
    risk: 'medium',
    description: 'Concentrated liquidity farming',
    protocolIcon: '/uniswap-icon.png',
  },
  {
    id: '3',
    protocol: 'Curve Finance',
    token: '3pool',
    apy: 8.7,
    tvl: 800000000,
    risk: 'low',
    description: 'Stablecoin yield optimization',
    protocolIcon: '/curve-icon.png',
  },
  {
    id: '4',
    protocol: 'Compound',
    token: 'DAI',
    apy: 3.8,
    tvl: 1200000000,
    risk: 'low',
    description: 'Traditional lending protocol',
    protocolIcon: '/compound-icon.png',
  },
]

const riskColors = {
  low: 'text-success-500 bg-success-500/20',
  medium: 'text-warning-500 bg-warning-500/20',
  high: 'text-error-500 bg-error-500/20',
}

export const YieldOpportunities: React.FC = () => {
  return (
    <GlassCard variant="elevated">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Yield Opportunities</h2>
          <p className="text-white/60">Top farming strategies across protocols</p>
        </div>
        <Button variant="ghost" size="sm">
          View All
          <ArrowRight size={16} className="ml-2" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {mockOpportunities.map((opportunity, index) => (
          <motion.div
            key={opportunity.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-subtle rounded-xl p-4 hover:glass transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">
                    {opportunity.protocol.charAt(0)}
                  </span>
                </div>
                <div>
                  <h3 className="text-white font-semibold">{opportunity.protocol}</h3>
                  <p className="text-white/60 text-sm">{opportunity.token}</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${riskColors[opportunity.risk]}`}>
                {opportunity.risk}
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm">APY</span>
                <span className="text-success-500 font-semibold">{formatAPY(opportunity.apy)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm">TVL</span>
                <span className="text-white font-medium">{formatCurrency(opportunity.tvl)}</span>
              </div>
            </div>

            <p className="text-white/80 text-sm mb-4">{opportunity.description}</p>

            <Button variant="primary" size="sm" className="w-full">
              <Zap size={16} className="mr-2" />
              Start Farming
            </Button>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
