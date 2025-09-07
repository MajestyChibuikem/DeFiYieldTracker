import { useState, useEffect, useCallback } from 'react'
import { web3Service, WalletInfo, SUPPORTED_CHAINS } from '@/lib/web3'
import { useStore } from '@/store/useStore'

export const useWallet = () => {
  const { setUser, setConnected, isConnected } = useStore()
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Check if wallet is already connected on mount
  useEffect(() => {
    const checkConnection = async () => {
      try {
        const info = await web3Service.getWalletInfo()
        if (info) {
          setWalletInfo(info)
          setConnected(true)
          setUser({
            id: '1',
            walletAddress: info.address,
            createdAt: new Date().toISOString(),
            totalValue: parseFloat(info.balance),
            positions: [],
          })
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error)
      }
    }

    checkConnection()
  }, [setConnected, setUser])

  // Listen for account changes
  useEffect(() => {
    if (typeof window.ethereum !== 'undefined') {
      const handleAccountsChanged = async (accounts: string[]) => {
        if (accounts.length === 0) {
          // User disconnected
          await disconnect()
        } else {
          // Account changed, refresh wallet info
          try {
            const info = await web3Service.getWalletInfo()
            if (info) {
              setWalletInfo(info)
              setUser({
                id: '1',
                walletAddress: info.address,
                createdAt: new Date().toISOString(),
                totalValue: parseFloat(info.balance),
                positions: [],
              })
            }
          } catch (error) {
            console.error('Error updating wallet info:', error)
          }
        }
      }

      const handleChainChanged = async () => {
        // Refresh wallet info when chain changes
        try {
          const info = await web3Service.getWalletInfo()
          if (info) {
            setWalletInfo(info)
          }
        } catch (error) {
          console.error('Error updating wallet info after chain change:', error)
        }
      }

      window.ethereum.on('accountsChanged', handleAccountsChanged)
      window.ethereum.on('chainChanged', handleChainChanged)

      return () => {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged)
        window.ethereum.removeListener('chainChanged', handleChainChanged)
      }
    }
  }, [setUser])

  const connect = useCallback(async () => {
    setIsConnecting(true)
    setError(null)

    try {
      const info = await web3Service.connectWallet()
      if (info) {
        setWalletInfo(info)
        setConnected(true)
        setUser({
          id: '1',
          walletAddress: info.address,
          createdAt: new Date().toISOString(),
          totalValue: parseFloat(info.balance),
          positions: [],
        })
      }
    } catch (error: any) {
      setError(error.message || 'Failed to connect wallet')
      console.error('Wallet connection error:', error)
    } finally {
      setIsConnecting(false)
    }
  }, [setConnected, setUser])

  const disconnect = useCallback(async () => {
    try {
      await web3Service.disconnectWallet()
      setWalletInfo(null)
      setConnected(false)
      setUser(null)
    } catch (error) {
      console.error('Error disconnecting wallet:', error)
    }
  }, [setConnected, setUser])

  const switchNetwork = useCallback(async (chainId: number) => {
    try {
      await web3Service.switchNetwork(chainId)
      // Wallet info will be updated via the chainChanged event
    } catch (error: any) {
      setError(error.message || 'Failed to switch network')
      console.error('Network switch error:', error)
    }
  }, [])

  const signMessage = useCallback(async (message: string) => {
    try {
      return await web3Service.signMessage(message)
    } catch (error: any) {
      setError(error.message || 'Failed to sign message')
      throw error
    }
  }, [])

  const getSupportedChains = useCallback(() => {
    return SUPPORTED_CHAINS
  }, [])

  return {
    walletInfo,
    isConnected,
    isConnecting,
    error,
    connect,
    disconnect,
    switchNetwork,
    signMessage,
    getSupportedChains,
  }
}
