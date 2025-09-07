import { ethers } from 'ethers'

export interface WalletInfo {
  address: string
  balance: string
  chainId: number
  networkName: string
}

export interface ChainInfo {
  id: number
  name: string
  rpcUrl: string
  explorer: string
  nativeCurrency: {
    name: string
    symbol: string
    decimals: number
  }
}

export const SUPPORTED_CHAINS: ChainInfo[] = [
  {
    id: 1,
    name: 'Ethereum',
    rpcUrl: 'https://mainnet.infura.io/v3/your-project-id',
    explorer: 'https://etherscan.io',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  {
    id: 137,
    name: 'Polygon',
    rpcUrl: 'https://polygon-rpc.com',
    explorer: 'https://polygonscan.com',
    nativeCurrency: {
      name: 'MATIC',
      symbol: 'MATIC',
      decimals: 18,
    },
  },
  {
    id: 42161,
    name: 'Arbitrum',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    explorer: 'https://arbiscan.io',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  {
    id: 10,
    name: 'Optimism',
    rpcUrl: 'https://mainnet.optimism.io',
    explorer: 'https://optimistic.etherscan.io',
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
]

export class Web3Service {
  private provider: ethers.providers.Web3Provider | null = null
  private signer: ethers.Signer | null = null

  async connectWallet(): Promise<WalletInfo | null> {
    try {
      // Check if MetaMask is installed
      if (typeof window.ethereum === 'undefined') {
        throw new Error('MetaMask is not installed')
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })

      if (accounts.length === 0) {
        throw new Error('No accounts found')
      }

      // Create provider and signer
      this.provider = new ethers.providers.Web3Provider(window.ethereum)
      this.signer = this.provider.getSigner()

      // Get account info
      const address = accounts[0]
      const balance = await this.provider.getBalance(address)
      const network = await this.provider.getNetwork()
      const chainId = network.chainId

      // Get network name
      const chainInfo = SUPPORTED_CHAINS.find(chain => chain.id === chainId)
      const networkName = chainInfo?.name || 'Unknown Network'

      return {
        address,
        balance: ethers.utils.formatEther(balance),
        chainId,
        networkName,
      }
    } catch (error) {
      console.error('Error connecting wallet:', error)
      throw error
    }
  }

  async disconnectWallet(): Promise<void> {
    this.provider = null
    this.signer = null
  }

  async switchNetwork(chainId: number): Promise<void> {
    if (!window.ethereum) {
      throw new Error('MetaMask is not installed')
    }

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: `0x${chainId.toString(16)}` }],
      })
    } catch (error: any) {
      // If the network is not added to MetaMask, add it
      if (error.code === 4902) {
        const chainInfo = SUPPORTED_CHAINS.find(chain => chain.id === chainId)
        if (!chainInfo) {
          throw new Error('Unsupported network')
        }

        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [
            {
              chainId: `0x${chainId.toString(16)}`,
              chainName: chainInfo.name,
              nativeCurrency: chainInfo.nativeCurrency,
              rpcUrls: [chainInfo.rpcUrl],
              blockExplorerUrls: [chainInfo.explorer],
            },
          ],
        })
      } else {
        throw error
      }
    }
  }

  async getWalletInfo(): Promise<WalletInfo | null> {
    if (!this.provider) {
      return null
    }

    try {
      const address = await this.signer?.getAddress()
      if (!address) return null

      const balance = await this.provider.getBalance(address)
      const network = await this.provider.getNetwork()
      const chainId = network.chainId

      const chainInfo = SUPPORTED_CHAINS.find(chain => chain.id === chainId)
      const networkName = chainInfo?.name || 'Unknown Network'

      return {
        address,
        balance: ethers.utils.formatEther(balance),
        chainId,
        networkName,
      }
    } catch (error) {
      console.error('Error getting wallet info:', error)
      return null
    }
  }

  async signMessage(message: string): Promise<string> {
    if (!this.signer) {
      throw new Error('Wallet not connected')
    }

    return await this.signer.signMessage(message)
  }

  getProvider() {
    return this.provider
  }

  getSigner() {
    return this.signer
  }
}

// Global Web3 service instance
export const web3Service = new Web3Service()

// Declare ethereum on window
declare global {
  interface Window {
    ethereum?: any
  }
}
