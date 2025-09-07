'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/layout/Header'
import { GlassCard } from '@/components/ui/GlassCard'
import { Button } from '@/components/ui/Button'
import { Wallet, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react'
import Link from 'next/link'

const walletOptions = [
  {
    id: 'metamask',
    name: 'MetaMask',
    description: 'The most popular Web3 wallet',
    icon: '🦊',
    popular: true,
    instructions: [
      'Install MetaMask extension',
      'Create or import a wallet',
      'Switch to Ethereum mainnet',
      'Click connect below'
    ]
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    description: 'Connect any wallet via QR code',
    icon: '🔗',
    popular: false,
    instructions: [
      'Open your mobile wallet',
      'Scan the QR code',
      'Approve the connection',
      'Start tracking your DeFi portfolio'
    ]
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    description: 'Official Coinbase wallet',
    icon: '🪙',
    popular: false,
    instructions: [
      'Download Coinbase Wallet',
      'Create or import a wallet',
      'Add funds to your wallet',
      'Connect to start tracking'
    ]
  }
]

export default function ConnectPage() {
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const handleConnect = async (walletId: string) => {
    setSelectedWallet(walletId)
    setIsConnecting(true)
    setConnectionStatus('connecting')
    setErrorMessage('')

    // Simulate connection process
    setTimeout(() => {
      if (walletId === 'metamask') {
        // Check if MetaMask is available
        if (typeof window.ethereum !== 'undefined') {
          setConnectionStatus('success')
        } else {
          setConnectionStatus('error')
          setErrorMessage('MetaMask is not installed. Please install MetaMask extension first.')
        }
      } else {
        setConnectionStatus('success')
      }
      setIsConnecting(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft size={16} className="mr-2" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-2">
            Connect Your Wallet
          </h1>
          <p className="text-white/60 text-lg">
            Choose your preferred wallet to start tracking your DeFi portfolio
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Wallet Options */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard variant="elevated">
              <h2 className="text-2xl font-bold text-white mb-6">Choose Your Wallet</h2>
              
              <div className="space-y-4">
                {walletOptions.map((wallet, index) => (
                  <motion.div
                    key={wallet.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <button
                      onClick={() => handleConnect(wallet.id)}
                      disabled={isConnecting}
                      className={`w-full p-4 glass-subtle rounded-lg hover:glass transition-all duration-200 text-left disabled:opacity-50 disabled:cursor-not-allowed ${
                        selectedWallet === wallet.id ? 'ring-2 ring-primary-500/50' : ''
                      }`}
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
                        ) : connectionStatus === 'success' && selectedWallet === wallet.id ? (
                          <CheckCircle className="w-5 h-5 text-success-500" />
                        ) : (
                          <Wallet className="w-5 h-5 text-white/40" />
                        )}
                      </div>
                    </button>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <GlassCard variant="elevated">
              <h2 className="text-2xl font-bold text-white mb-6">How to Connect</h2>
              
              {selectedWallet ? (
                <div>
                  {connectionStatus === 'error' && (
                    <div className="mb-4 p-4 bg-error-500/20 border border-error-500/30 rounded-lg flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-error-500" />
                      <span className="text-error-500 text-sm">{errorMessage}</span>
                    </div>
                  )}
                  
                  {connectionStatus === 'success' && (
                    <div className="mb-4 p-4 bg-success-500/20 border border-success-500/30 rounded-lg flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-success-500" />
                      <span className="text-success-500 text-sm">Wallet connected successfully!</span>
                    </div>
                  )}
                  
                  <div className="space-y-4">
                    {walletOptions.find(w => w.id === selectedWallet)?.instructions.map((instruction, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-primary-500/20 text-primary-400 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <p className="text-white/80">{instruction}</p>
                      </div>
                    ))}
                  </div>
                  
                  {connectionStatus === 'success' && (
                    <div className="mt-6">
                      <Link href="/">
                        <Button variant="primary" size="lg" className="w-full">
                          Go to Dashboard
                        </Button>
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Wallet className="w-16 h-16 text-white/20 mx-auto mb-4" />
                  <p className="text-white/60">Select a wallet to see connection instructions</p>
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
