'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Search, Filter, Download, ExternalLink, ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle } from 'lucide-react'
import { formatCurrency, shortenAddress } from '@/lib/utils'
import type { Transaction } from '@/types'

const mockTransactions: Transaction[] = [
  {
    id: '1',
    txHash: '0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
    protocol: 'Aave',
    action: 'deposit',
    amount: 10000,
    usdValue: 10000,
    timestamp: '2024-01-15T10:30:00Z',
    status: 'confirmed',
  },
  {
    id: '2',
    txHash: '0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890',
    protocol: 'Uniswap',
    action: 'swap',
    amount: 2.5,
    usdValue: 7500,
    timestamp: '2024-01-14T15:45:00Z',
    status: 'confirmed',
  },
  {
    id: '3',
    txHash: '0x7890abcdef1234567890abcdef1234567890abcdef1234567890abcdef123456',
    protocol: 'Compound',
    action: 'withdraw',
    amount: 5000,
    usdValue: 5000,
    timestamp: '2024-01-13T09:15:00Z',
    status: 'confirmed',
  },
  {
    id: '4',
    txHash: '0x4567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef123',
    protocol: 'Curve',
    action: 'claim',
    amount: 250,
    usdValue: 250,
    timestamp: '2024-01-12T14:20:00Z',
    status: 'pending',
  },
  {
    id: '5',
    txHash: '0xdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890abc',
    protocol: 'Aave',
    action: 'deposit',
    amount: 8000,
    usdValue: 8000,
    timestamp: '2024-01-11T11:30:00Z',
    status: 'failed',
  },
  {
    id: '6',
    txHash: '0x234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef12',
    protocol: 'Uniswap',
    action: 'swap',
    amount: 1.8,
    usdValue: 5400,
    timestamp: '2024-01-10T16:45:00Z',
    status: 'confirmed',
  },
]

const protocolFilters = ['All', 'Aave', 'Uniswap', 'Compound', 'Curve']
const actionFilters = ['All', 'deposit', 'withdraw', 'swap', 'claim']
const statusFilters = ['All', 'confirmed', 'pending', 'failed']

export default function TransactionsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProtocol, setSelectedProtocol] = useState('All')
  const [selectedAction, setSelectedAction] = useState('All')
  const [selectedStatus, setSelectedStatus] = useState('All')

  const filteredTransactions = mockTransactions.filter(tx => {
    const matchesSearch = tx.txHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tx.protocol.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesProtocol = selectedProtocol === 'All' || tx.protocol === selectedProtocol
    const matchesAction = selectedAction === 'All' || tx.action === selectedAction
    const matchesStatus = selectedStatus === 'All' || tx.status === selectedStatus

    return matchesSearch && matchesProtocol && matchesAction && matchesStatus
  })

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'deposit':
        return <ArrowDownLeft className="w-4 h-4 text-success-500" />
      case 'withdraw':
        return <ArrowUpRight className="w-4 h-4 text-error-500" />
      case 'swap':
        return <ExternalLink className="w-4 h-4 text-primary-500" />
      case 'claim':
        return <CheckCircle className="w-4 h-4 text-warning-500" />
      default:
        return <ExternalLink className="w-4 h-4 text-white/60" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-success-500" />
      case 'pending':
        return <Clock className="w-4 h-4 text-warning-500" />
      case 'failed':
        return <XCircle className="w-4 h-4 text-error-500" />
      default:
        return <Clock className="w-4 h-4 text-white/60" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-success-500 bg-success-500/20'
      case 'pending':
        return 'text-warning-500 bg-warning-500/20'
      case 'failed':
        return 'text-error-500 bg-error-500/20'
      default:
        return 'text-white/60 bg-white/10'
    }
  }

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
            Transaction History
          </h1>
          <p className="text-white/60 text-lg">
            Track all your DeFi interactions and transactions
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <GlassCard variant="elevated">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <Input
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                icon={<Search size={16} />}
              />
              
              <select
                value={selectedProtocol}
                onChange={(e) => setSelectedProtocol(e.target.value)}
                className="input-glass"
              >
                {protocolFilters.map(filter => (
                  <option key={filter} value={filter}>{filter}</option>
                ))}
              </select>
              
              <select
                value={selectedAction}
                onChange={(e) => setSelectedAction(e.target.value)}
                className="input-glass"
              >
                {actionFilters.map(filter => (
                  <option key={filter} value={filter}>{filter}</option>
                ))}
              </select>
              
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="input-glass"
              >
                {statusFilters.map(filter => (
                  <option key={filter} value={filter}>{filter}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <p className="text-white/60 text-sm">
                {filteredTransactions.length} transactions found
              </p>
              <Button variant="ghost" size="sm">
                <Download size={16} className="mr-2" />
                Export CSV
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Transactions Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GlassCard variant="elevated" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Transaction</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Protocol</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Action</th>
                    <th className="text-right py-4 px-4 text-white/60 font-medium">Amount</th>
                    <th className="text-right py-4 px-4 text-white/60 font-medium">Value</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Status</th>
                    <th className="text-left py-4 px-4 text-white/60 font-medium">Date</th>
                    <th className="text-right py-4 px-4 text-white/60 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((tx, index) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.05 }}
                      className="border-b border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                            <span className="text-white text-xs font-bold">
                              {tx.protocol.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="text-white font-medium text-sm">{shortenAddress(tx.txHash)}</p>
                            <p className="text-white/60 text-xs">Hash</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="text-white font-medium">{tx.protocol}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          {getActionIcon(tx.action)}
                          <span className="text-white font-medium capitalize">{tx.action}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-white font-medium">{tx.amount.toFixed(4)}</p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <p className="text-white font-medium">{formatCurrency(tx.usdValue)}</p>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(tx.status)}
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(tx.status)}`}>
                            {tx.status}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <p className="text-white/80 text-sm">
                          {new Date(tx.timestamp).toLocaleDateString()}
                        </p>
                        <p className="text-white/60 text-xs">
                          {new Date(tx.timestamp).toLocaleTimeString()}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
                          <ExternalLink size={16} />
                        </Button>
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
