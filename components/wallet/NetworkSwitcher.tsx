'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Check, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useWallet } from '@/hooks/useWallet'
import { SUPPORTED_CHAINS } from '@/lib/web3'

interface NetworkSwitcherProps {
  className?: string
}

const networkIcons: Record<number, string> = {
  1: '🔵', // Ethereum
  137: '🟣', // Polygon
  42161: '🔴', // Arbitrum
  10: '🟠', // Optimism
}

export const NetworkSwitcher: React.FC<NetworkSwitcherProps> = ({ className }) => {
  const { walletInfo, switchNetwork, isConnected } = useWallet()
  const [isOpen, setIsOpen] = useState(false)
  const [isSwitching, setIsSwitching] = useState(false)

  const currentNetwork = SUPPORTED_CHAINS.find(chain => chain.id === walletInfo?.chainId)

  const handleNetworkSwitch = async (chainId: number) => {
    if (!isConnected) return
    
    setIsSwitching(true)
    try {
      await switchNetwork(chainId)
      setIsOpen(false)
    } catch (error) {
      console.error('Failed to switch network:', error)
    } finally {
      setIsSwitching(false)
    }
  }

  if (!isConnected) {
    return null
  }

  return (
    <div className={`relative ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        className="flex items-center space-x-2 px-3 py-2"
        onClick={() => setIsOpen(!isOpen)}
        disabled={isSwitching}
      >
        <span className="text-lg">{networkIcons[walletInfo?.chainId || 1]}</span>
        <span className="text-white/80 text-sm font-medium">
          {currentNetwork?.name || 'Unknown'}
        </span>
        <ChevronDown className={`w-4 h-4 text-white/60 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full right-0 mt-2 w-64 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl z-50"
          >
            <div className="p-3 border-b border-white/10">
              <h3 className="text-white font-semibold text-sm">Select Network</h3>
            </div>
            
            <div className="p-2">
              {SUPPORTED_CHAINS.map((network) => {
                const isCurrent = network.id === walletInfo?.chainId
                const isSupported = true // You can add logic to check if network is supported

                return (
                  <button
                    key={network.id}
                    onClick={() => handleNetworkSwitch(network.id)}
                    disabled={isCurrent || !isSupported || isSwitching}
                    className={`w-full p-3 rounded-lg text-left transition-all duration-200 ${
                      isCurrent
                        ? 'bg-primary-500/20 border border-primary-500/30'
                        : 'hover:bg-white/10 border border-transparent'
                    } ${!isSupported ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{networkIcons[network.id]}</span>
                        <div>
                          <p className={`text-sm font-medium ${isCurrent ? 'text-primary-400' : 'text-white'}`}>
                            {network.name}
                          </p>
                          <p className="text-white/60 text-xs">
                            {network.nativeCurrency.symbol}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        {!isSupported && (
                          <AlertTriangle className="w-4 h-4 text-warning-500" />
                        )}
                        {isCurrent && (
                          <Check className="w-4 h-4 text-primary-400" />
                        )}
                        {isSwitching && network.id === walletInfo?.chainId && (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {!isSupported && (
              <div className="p-3 border-t border-white/10">
                <p className="text-warning-500 text-xs">
                  Some networks may not be fully supported yet
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
