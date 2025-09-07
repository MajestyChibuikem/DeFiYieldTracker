import React from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, TrendingUp, TrendingDown } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { formatCurrency, formatAPY, shortenAddress } from '@/lib/utils'
import type { Position } from '@/types'

interface PositionsTableProps {
  positions: Position[]
}

export const PositionsTable: React.FC<PositionsTableProps> = ({ positions }) => {
  return (
    <GlassCard variant="elevated" className="overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Active Positions</h2>
        <button className="text-primary-400 hover:text-primary-300 transition-colors text-sm">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-4 px-4 text-white/60 font-medium">Protocol</th>
              <th className="text-left py-4 px-4 text-white/60 font-medium">Token</th>
              <th className="text-right py-4 px-4 text-white/60 font-medium">Amount</th>
              <th className="text-right py-4 px-4 text-white/60 font-medium">Value</th>
              <th className="text-right py-4 px-4 text-white/60 font-medium">APY</th>
              <th className="text-right py-4 px-4 text-white/60 font-medium">24h</th>
              <th className="text-right py-4 px-4 text-white/60 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((position, index) => (
              <motion.tr
                key={position.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="border-b border-white/5 hover:bg-white/5 transition-colors"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {position.protocol.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-medium">{position.protocol}</p>
                      <p className="text-white/60 text-sm">{shortenAddress(position.tokenAddress)}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-white/20 rounded-full"></div>
                    <span className="text-white font-medium">{position.tokenSymbol}</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <p className="text-white font-medium">{position.amount.toFixed(4)}</p>
                </td>
                <td className="py-4 px-4 text-right">
                  <p className="text-white font-medium">{formatCurrency(position.usdValue)}</p>
                </td>
                <td className="py-4 px-4 text-right">
                  <span className="text-success-500 font-medium">{formatAPY(position.apy)}</span>
                </td>
                <td className="py-4 px-4 text-right">
                  <div className="flex items-center justify-end space-x-1">
                    <TrendingUp className="w-4 h-4 text-success-500" />
                    <span className="text-success-500 text-sm">+2.4%</span>
                  </div>
                </td>
                <td className="py-4 px-4 text-right">
                  <button className="text-primary-400 hover:text-primary-300 transition-colors">
                    <ExternalLink size={16} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  )
}
