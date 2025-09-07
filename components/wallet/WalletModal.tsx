'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Wallet, ChevronDown, Check, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { GlassCard } from '@/components/ui/GlassCard'
import { useWallet } from '@/hooks/useWallet'
import { formatCurrency } from '@/lib/utils'

interface WalletModalProps {
  isOpen: boolean
  onClose: () => void
}

const walletOptions = [
  {
    id: 'metamask',
    name: 'MetaMask',
    description: 'Connect with MetaMask wallet',
    icon: '🦊',
    popular: true,
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    description: 'Connect with any wallet',
    icon: '🔗',
    popular: false,
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    description: 'Connect with Coinbase Wallet',
    icon: '🪙',
    popular: false,
  },
]

export const WalletModal: React.FC<WalletModalProps> = ({ isOpen, onClose }) => {
  const { connect, disconnect, isConnected, walletInfo, isConnecting, error } = useWallet()
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)

  const handleConnect = async (walletId: string) => {
    setSelectedWallet(walletId)
    try {
      await connect()
      onClose()
    } catch (error) {
      console.error('Connection failed:', error)
    }
  }

  const handleDisconnect = async () => {
    await disconnect()
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <GlassCard variant="elevated" className="relative">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Connect Wallet</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-8 h-8 p-0"
                  onClick={onClose}
                >
                  <X size={20} />
                </Button>
              </div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-error-500/20 border border-error-500/30 rounded-lg flex items-center space-x-2"
                >
                  <AlertCircle className="w-4 h-4 text-error-500" />
                  <span className="text-error-500 text-sm">{error}</span>
                </motion.div>
              )}

              {/* Connected Wallet Info */}
              {isConnected && walletInfo ? (
                <div className="space-y-4">
                  <div className="p-4 glass-subtle rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/60 text-sm">Connected</span>
                      <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                    </div>
                    <p className="text-white font-medium text-sm mb-1">
                      {walletInfo.address.slice(0, 6)}...{walletInfo.address.slice(-4)}
                    </p>
                    <p className="text-white/60 text-xs">{walletInfo.networkName}</p>
                    <p className="text-white font-semibold mt-2">
                      {formatCurrency(parseFloat(walletInfo.balance))} {walletInfo.networkName === 'Ethereum' ? 'ETH' : 'MATIC'}
                    </p>
                  </div>
                  
                  <Button
                    variant="error"
                    size="lg"
                    className="w-full"
                    onClick={handleDisconnect}
                  >
                    Disconnect Wallet
                  </Button>
                </div>
              ) : (
                /* Wallet Options */
                <div className="space-y-3">
                  {walletOptions.map((wallet) => (
                    <motion.div
                      key={wallet.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <button
                        onClick={() => handleConnect(wallet.id)}
                        disabled={isConnecting}
                        className="w-full p-4 glass-subtle rounded-lg hover:glass transition-all duration-200 text-left disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{wallet.icon}</span>
                            <div>
                              <div className="flex items-center space-x-2">
                                <p className="text-white font-semibold">{wallet.name}</p>
                                {wallet.popular && (
                                  <span className="px-2 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-full">
                                    Popular
                                  </span>
                                )}
                              </div>
                              <p className="text-white/60 text-sm">{wallet.description}</p>
                            </div>
                          </div>
                          {isConnecting && selectedWallet === wallet.id ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          ) : (
                            <ChevronDown className="w-5 h-5 text-white/40" />
                          )}
                        </div>
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-white/10">
                <p className="text-white/40 text-xs text-center">
                  By connecting your wallet, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
