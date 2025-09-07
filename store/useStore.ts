import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Portfolio, Position, Transaction, Theme, User } from '@/types'

interface AppState {
  // User state
  user: User | null
  isConnected: boolean
  
  // Portfolio state
  portfolio: Portfolio | null
  positions: Position[]
  transactions: Transaction[]
  
  // UI state
  theme: Theme
  sidebarOpen: boolean
  loading: boolean
  
  // Actions
  setUser: (user: User | null) => void
  setConnected: (connected: boolean) => void
  setPortfolio: (portfolio: Portfolio) => void
  setPositions: (positions: Position[]) => void
  setTransactions: (transactions: Transaction[]) => void
  setTheme: (theme: Theme) => void
  setSidebarOpen: (open: boolean) => void
  setLoading: (loading: boolean) => void
  
  // Computed values
  totalValue: number
  change24h: number
  change24hPercent: number
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isConnected: false,
      portfolio: null,
      positions: [],
      transactions: [],
      theme: 'dark',
      sidebarOpen: false,
      loading: false,
      
      // Actions
      setUser: (user) => set({ user }),
      setConnected: (isConnected) => set({ isConnected }),
      setPortfolio: (portfolio) => set({ portfolio }),
      setPositions: (positions) => set({ positions }),
      setTransactions: (transactions) => set({ transactions }),
      setTheme: (theme) => set({ theme }),
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      setLoading: (loading) => set({ loading }),
      
      // Computed values
      get totalValue() {
        return get().portfolio?.totalValue || 0
      },
      get change24h() {
        return get().portfolio?.change24h || 0
      },
      get change24hPercent() {
        return get().portfolio?.change24hPercent || 0
      },
    }),
    {
      name: 'defi-tracker-storage',
      partialize: (state) => ({
        theme: state.theme,
        user: state.user,
      }),
    }
  )
)
