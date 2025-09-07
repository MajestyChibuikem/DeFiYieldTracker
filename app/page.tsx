'use client'

import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { PortfolioOverview } from '@/components/dashboard/PortfolioOverview'
import { PositionsTable } from '@/components/dashboard/PositionsTable'
import { YieldOpportunities } from '@/components/dashboard/YieldOpportunities'
import { PortfolioChart } from '@/components/charts/PortfolioChart'
import { useStore } from '@/store/useStore'
import type { Position } from '@/types'

// Mock data for demonstration
const mockPositions: Position[] = [
  {
    id: '1',
    protocol: 'Aave',
    tokenAddress: '0xA0b86a33E6441b8c4C8B8C8C8C8C8C8C8C8C8C8C',
    tokenSymbol: 'USDC',
    amount: 10000,
    usdValue: 10000,
    apy: 3.2,
    lastUpdated: new Date().toISOString(),
    chainId: 1,
  },
  {
    id: '2',
    protocol: 'Compound',
    tokenAddress: '0xB0b86a33E6441b8c4C8B8C8C8C8C8C8C8C8C8C8C',
    tokenSymbol: 'DAI',
    amount: 5000,
    usdValue: 5000,
    apy: 4.1,
    lastUpdated: new Date().toISOString(),
    chainId: 1,
  },
  {
    id: '3',
    protocol: 'Uniswap',
    tokenAddress: '0xC0b86a33E6441b8c4C8B8C8C8C8C8C8C8C8C8C8C',
    tokenSymbol: 'ETH',
    amount: 2.5,
    usdValue: 7500,
    apy: 12.5,
    lastUpdated: new Date().toISOString(),
    chainId: 1,
  },
  {
    id: '4',
    protocol: 'Curve',
    tokenAddress: '0xD0b86a33E6441b8c4C8B8C8C8C8C8C8C8C8C8C8C',
    tokenSymbol: 'USDT',
    amount: 8000,
    usdValue: 8000,
    apy: 8.7,
    lastUpdated: new Date().toISOString(),
    chainId: 1,
  },
]

export default function Home() {
  const { setPortfolio, setPositions } = useStore()

  useEffect(() => {
    // Initialize with mock data
    const mockPortfolio = {
      totalValue: 30500,
      change24h: 1250,
      change24hPercent: 4.1,
      positions: mockPositions,
      transactions: [],
    }

    setPortfolio(mockPortfolio)
    setPositions(mockPositions)
  }, [setPortfolio, setPositions])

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
            Welcome back, <span className="gradient-text">Trader</span>
          </h1>
          <p className="text-white/60 text-lg">
            Here's your DeFi portfolio overview
          </p>
        </motion.div>

        <div className="space-y-8">
          <PortfolioOverview />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <PortfolioChart />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <YieldOpportunities />
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <PositionsTable positions={mockPositions} />
          </motion.div>
        </div>
      </main>
    </div>
  )
}
