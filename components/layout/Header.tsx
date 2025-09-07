import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Wallet, Menu, Sun, Moon, Bell, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useStore } from '@/store/useStore'
import { cn, formatCurrency } from '@/lib/utils'
import Link from 'next/link'

export const Header: React.FC = () => {
  const { theme, setTheme, sidebarOpen, setSidebarOpen, isConnected, user } = useStore()
  const [showNotifications, setShowNotifications] = useState(false)
  const notificationsRef = useRef<HTMLDivElement>(null)

  // Click outside handler for notifications
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
    }

    if (showNotifications) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showNotifications])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
  }

  const notifications = [
    {
      id: 1,
      title: 'New Yield Opportunity',
      message: 'Uniswap V3 ETH/USDC pool now offers 18.5% APY',
      time: '2 minutes ago',
      type: 'yield'
    },
    {
      id: 2,
      title: 'Transaction Confirmed',
      message: 'Your Aave deposit of 10,000 USDC has been confirmed',
      time: '15 minutes ago',
      type: 'transaction'
    },
    {
      id: 3,
      title: 'Portfolio Update',
      message: 'Your portfolio value increased by 4.1% today',
      time: '1 hour ago',
      type: 'portfolio'
    }
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="bg-black/20 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-white font-display text-xl font-bold">
                DeFi Tracker
              </span>
            </motion.div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="/" className="text-white/80 hover:text-white transition-colors">
                Portfolio
              </a>
              <a href="/yields" className="text-white/80 hover:text-white transition-colors">
                Yields
              </a>
              <a href="/analytics" className="text-white/80 hover:text-white transition-colors">
                Analytics
              </a>
              <a href="/transactions" className="text-white/80 hover:text-white transition-colors">
                Transactions
              </a>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
                className="w-10 h-10 p-0"
              >
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
              </Button>

              {/* Notifications */}
              <div className="relative" ref={notificationsRef}>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-10 h-10 p-0 relative"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell size={20} />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-error-500 rounded-full animate-pulse"></span>
                </Button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute right-0 top-12 w-80 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl shadow-2xl z-50"
                  >
                    <div className="p-4 border-b border-white/10">
                      <div className="flex items-center justify-between">
                        <h3 className="text-white font-semibold">Notifications</h3>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-6 h-6 p-0"
                          onClick={() => setShowNotifications(false)}
                        >
                          <X size={16} />
                        </Button>
                      </div>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer"
                        >
                          <div className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                            <div className="flex-1 min-w-0">
                              <p className="text-white font-medium text-sm">{notification.title}</p>
                              <p className="text-white/60 text-sm mt-1">{notification.message}</p>
                              <p className="text-white/40 text-xs mt-2">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 border-t border-white/10">
                      <Button variant="ghost" size="sm" className="w-full">
                        View All Notifications
                      </Button>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Connect Wallet */}
              {isConnected ? (
                <div className="flex items-center space-x-3">
                  <div className="text-sm text-white/80">
                    {user?.walletAddress ? `${user.walletAddress.slice(0, 6)}...${user.walletAddress.slice(-4)}` : 'Connected'}
                  </div>
                  <div className="w-2 h-2 bg-success-500 rounded-full"></div>
                </div>
              ) : (
                <Link href="/connect">
                  <Button variant="primary" size="sm">
                    <Wallet size={16} className="mr-2" />
                    Connect Wallet
                  </Button>
                </Link>
              )}

              {/* Mobile Menu */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden w-10 h-10 p-0"
              >
                <Menu size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>


    </motion.header>
  )
}
