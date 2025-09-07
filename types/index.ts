export interface Position {
  id: string
  protocol: string
  tokenAddress: string
  tokenSymbol: string
  amount: number
  usdValue: number
  apy: number
  lastUpdated: string
  chainId: number
  protocolIcon?: string
  tokenIcon?: string
}

export interface Transaction {
  id: string
  txHash: string
  protocol: string
  action: 'deposit' | 'withdraw' | 'claim' | 'swap'
  amount: number
  usdValue: number
  timestamp: string
  status: 'pending' | 'confirmed' | 'failed'
}

export interface Portfolio {
  totalValue: number
  change24h: number
  change24hPercent: number
  positions: Position[]
  transactions: Transaction[]
}

export interface YieldOpportunity {
  id: string
  protocol: string
  token: string
  apy: number
  tvl: number
  risk: 'low' | 'medium' | 'high'
  description: string
  protocolIcon?: string
}

export interface Protocol {
  name: string
  icon: string
  tvl: number
  apy: number
  risk: 'low' | 'medium' | 'high'
  chains: number[]
}

export interface User {
  id: string
  walletAddress: string
  createdAt: string
  totalValue: number
  positions: Position[]
}

export interface ChartData {
  labels: string[]
  datasets: {
    label: string
    data: number[]
    borderColor: string
    backgroundColor: string
    tension: number
  }[]
}

export type Theme = 'light' | 'dark'
export type ChainId = 1 | 137 | 42161 | 10 // Ethereum, Polygon, Arbitrum, Optimism
