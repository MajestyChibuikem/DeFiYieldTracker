'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { TrendingUp, TrendingDown, Zap, Shield, Target, BarChart3 } from 'lucide-react'
import { formatAPY, formatCurrency } from '@/lib/utils'

const yieldCategories = [
  {
    name: 'Lending',
    icon: Shield,
    color: 'from-blue-500 to-cyan-500',
    opportunities: [
      { protocol: 'Aave V3', apy: 4.2, tvl: 2500000000, risk: 'low' },
      { protocol: 'Compound', apy: 3.8, tvl: 1200000000, risk: 'low' },
      { protocol: 'Morpho', apy: 5.1, tvl: 800000000, risk: 'medium' },
    ]
  },
  {
    name: 'DEX Farming',
    icon: Zap,
    color: 'from-green-500 to-emerald-500',
    opportunities: [
      { protocol: 'Uniswap V3', apy: 18.5, tvl: 1500000000, risk: 'medium' },
      { protocol: 'SushiSwap', apy: 12.3, tvl: 900000000, risk: 'medium' },
      { protocol: 'Balancer', apy: 15.7, tvl: 600000000, risk: 'high' },
    ]
  },
  {
    name: 'Stablecoin',
    icon: Target,
    color: 'from-purple-500 to-pink-500',
    opportunities: [
      { protocol: 'Curve Finance', apy: 8.7, tvl: 800000000, risk: 'low' },
      { protocol: 'Convex Finance', apy: 12.1, tvl: 500000000, risk: 'medium' },
      { protocol: 'Yearn Finance', apy: 9.3, tvl: 400000000, risk: 'medium' },
    ]
  },
  {
    name: 'Liquid Staking',
    icon: BarChart3,
    color: 'from-orange-500 to-red-500',
    opportunities: [
      { protocol: 'Lido', apy: 4.1, tvl: 3000000000, risk: 'low' },
      { protocol: 'Rocket Pool', apy: 4.8, tvl: 1200000000, risk: 'low' },
      { protocol: 'Frax Ether', apy: 4.5, tvl: 800000000, risk: 'low' },
    ]
  }
]

const topOpportunities = [
  {
    id: '1',
    protocol: 'Uniswap V3',
    pair: 'ETH/USDC',
    apy: 18.5,
    tvl: 1500000000,
    risk: 'medium',
    description: 'Concentrated liquidity farming with high yield potential',
    change24h: 2.3,
  },
  {
    id: '2',
    protocol: 'Convex Finance',
    pair: '3pool',
    apy: 12.1,
    tvl: 500000000,
    risk: 'medium',
    description: 'Curve yield optimization with boosted rewards',
    change24h: -0.8,
  },
  {
    id: '3',
    protocol: 'Balancer',
    pair: 'BAL/WETH',
    apy: 15.7,
    tvl: 600000000,
    risk: 'high',
    description: 'Balancer token farming with dual rewards',
    change24h: 1.5,
  },
  {
    id: '4',
    protocol: 'Morpho',
    pair: 'USDC',
    apy: 5.1,
    tvl: 800000000,
    risk: 'medium',
    description: 'Peer-to-peer lending with competitive rates',
    change24h: 0.3,
  },
]

export default function YieldsPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Yield Opportunities
          </h1>
          <p className="text-white/60 text-lg">
            Discover the best farming strategies across DeFi protocols
          </p>
        </motion.div>

        {/* Top Opportunities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <GlassCard variant="elevated">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Top Opportunities</h2>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topOpportunities.map((opportunity, index) => (
                <motion.div
                  key={opportunity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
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
                        <p className="text-white/60 text-sm">{opportunity.pair}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        {opportunity.change24h >= 0 ? (
                          <TrendingUp className="w-4 h-4 text-success-500" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-error-500" />
                        )}
                        <span className={`text-sm font-medium ${opportunity.change24h >= 0 ? 'text-success-500' : 'text-error-500'}`}>
                          {opportunity.change24h >= 0 ? '+' : ''}{opportunity.change24h}%
                        </span>
                      </div>
                      <div className="px-2 py-1 rounded-full text-xs font-medium bg-warning-500/20 text-warning-500">
                        {opportunity.risk}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-sm">APY</span>
                      <span className="text-success-500 font-semibold text-lg">{formatAPY(opportunity.apy)}</span>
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
        </motion.div>

        {/* Yield Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6">Yield Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {yieldCategories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <GlassCard variant="elevated" className="h-full">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-xl flex items-center justify-center`}>
                      <category.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{category.name}</h3>
                  </div>
                  
                  <div className="space-y-3">
                    {category.opportunities.map((opp, oppIndex) => (
                      <div key={oppIndex} className="flex items-center justify-between p-3 glass-subtle rounded-lg">
                        <div>
                          <p className="text-white font-medium">{opp.protocol}</p>
                          <p className="text-white/60 text-sm">{opp.risk} risk</p>
                        </div>
                        <div className="text-right">
                          <p className="text-success-500 font-semibold">{formatAPY(opp.apy)}</p>
                          <p className="text-white/60 text-sm">{formatCurrency(opp.tvl)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Button variant="ghost" size="sm" className="w-full mt-4">
                    Explore {category.name}
                  </Button>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}
