'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { GlassCard } from '@/components/ui/GlassCard'
import { PortfolioChart } from '@/components/charts/PortfolioChart'
import { TrendingUp, TrendingDown, DollarSign, Percent, BarChart3, PieChart, Activity } from 'lucide-react'
import { formatCurrency, formatPercentage } from '@/lib/utils'

const performanceMetrics = [
  {
    title: 'Total Return',
    value: '+148.2%',
    change: '+12.5%',
    isPositive: true,
    icon: TrendingUp,
    color: 'text-success-500',
  },
  {
    title: 'Sharpe Ratio',
    value: '2.34',
    change: '+0.15',
    isPositive: true,
    icon: BarChart3,
    color: 'text-primary-500',
  },
  {
    title: 'Max Drawdown',
    value: '-8.7%',
    change: '-2.1%',
    isPositive: false,
    icon: TrendingDown,
    color: 'text-error-500',
  },
  {
    title: 'Volatility',
    value: '12.3%',
    change: '-1.2%',
    isPositive: true,
    icon: Activity,
    color: 'text-warning-500',
  },
]

const protocolAllocation = [
  { protocol: 'Aave', percentage: 35, value: 10675, color: 'from-blue-500 to-cyan-500' },
  { protocol: 'Uniswap', percentage: 25, value: 7625, color: 'from-green-500 to-emerald-500' },
  { protocol: 'Compound', percentage: 20, value: 6100, color: 'from-purple-500 to-pink-500' },
  { protocol: 'Curve', percentage: 15, value: 4575, color: 'from-orange-500 to-red-500' },
  { protocol: 'Others', percentage: 5, value: 1525, color: 'from-gray-500 to-slate-500' },
]

const monthlyReturns = [
  { month: 'Jan', return: 8.2, benchmark: 5.1 },
  { month: 'Feb', return: 12.5, benchmark: 4.8 },
  { month: 'Mar', return: -2.1, benchmark: -1.2 },
  { month: 'Apr', return: 15.3, benchmark: 6.2 },
  { month: 'May', return: 9.8, benchmark: 3.9 },
  { month: 'Jun', return: 18.7, benchmark: 7.1 },
  { month: 'Jul', return: 11.2, benchmark: 5.4 },
  { month: 'Aug', return: -3.4, benchmark: -2.1 },
  { month: 'Sep', return: 14.6, benchmark: 6.8 },
  { month: 'Oct', return: 22.1, benchmark: 8.3 },
  { month: 'Nov', return: 16.9, benchmark: 7.5 },
  { month: 'Dec', return: 19.4, benchmark: 9.2 },
]

export default function AnalyticsPage() {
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
            Portfolio Analytics
          </h1>
          <p className="text-white/60 text-lg">
            Deep dive into your portfolio performance and risk metrics
          </p>
        </motion.div>

        {/* Performance Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceMetrics.map((metric, index) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <GlassCard variant="elevated" className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-white/10 rounded-xl mb-4 mx-auto">
                    <metric.icon className={`w-6 h-6 ${metric.color}`} />
                  </div>
                  <h3 className="text-white/60 text-sm font-medium mb-2">{metric.title}</h3>
                  <p className="text-3xl font-bold text-white mb-2">{metric.value}</p>
                  <div className="flex items-center justify-center space-x-1">
                    {metric.isPositive ? (
                      <TrendingUp className="w-4 h-4 text-success-500" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-error-500" />
                    )}
                    <span className={`text-sm font-medium ${metric.isPositive ? 'text-success-500' : 'text-error-500'}`}>
                      {metric.change}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Portfolio Performance Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <PortfolioChart />
          </motion.div>

          {/* Protocol Allocation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <GlassCard variant="elevated">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">Protocol Allocation</h2>
                <p className="text-white/60">Distribution across DeFi protocols</p>
              </div>
              
              <div className="space-y-4">
                {protocolAllocation.map((item, index) => (
                  <div key={item.protocol} className="flex items-center space-x-4">
                    <div className={`w-4 h-4 bg-gradient-to-r ${item.color} rounded-full`}></div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-white font-medium">{item.protocol}</span>
                        <span className="text-white/60 text-sm">{formatCurrency(item.value)}</span>
                      </div>
                      <div className="w-full bg-white/10 rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r ${item.color} h-2 rounded-full transition-all duration-500`}
                          style={{ width: `${item.percentage}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-white/60 text-sm w-12 text-right">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Monthly Returns Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <GlassCard variant="elevated">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Monthly Returns</h2>
              <p className="text-white/60">Performance vs benchmark (S&P 500)</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Month</th>
                    <th className="text-right py-4 px-4 text-white/60 font-medium">Portfolio</th>
                    <th className="text-right py-4 px-4 text-white/60 font-medium">Benchmark</th>
                    <th className="text-right py-4 px-4 text-white/60 font-medium">Alpha</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyReturns.map((item, index) => (
                    <motion.tr
                      key={item.month}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4 text-white font-medium">{item.month}</td>
                      <td className={`py-4 px-4 text-right font-medium ${item.return >= 0 ? 'text-success-500' : 'text-error-500'}`}>
                        {item.return >= 0 ? '+' : ''}{formatPercentage(item.return)}
                      </td>
                      <td className={`py-4 px-4 text-right text-white/60 ${item.benchmark >= 0 ? 'text-success-500' : 'text-error-500'}`}>
                        {item.benchmark >= 0 ? '+' : ''}{formatPercentage(item.benchmark)}
                      </td>
                      <td className={`py-4 px-4 text-right font-medium ${item.return - item.benchmark >= 0 ? 'text-success-500' : 'text-error-500'}`}>
                        {item.return - item.benchmark >= 0 ? '+' : ''}{formatPercentage(item.return - item.benchmark)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </motion.div>
      </main>
    </div>
  )
}
