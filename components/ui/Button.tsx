import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  className?: string
}

const variants = {
  primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white border-primary-500/20',
  secondary: 'bg-gradient-to-r from-secondary-500 to-secondary-600 text-white border-secondary-500/20',
  ghost: 'bg-white/10 text-white border-white/20 hover:bg-white/20',
  outline: 'bg-transparent text-white border-white/30 hover:bg-white/10',
  error: 'bg-gradient-to-r from-error-500 to-error-600 text-white border-error-500/20',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  disabled,
  ...props
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      disabled={disabled || loading}
      className={cn(
        'relative inline-flex items-center justify-center font-medium rounded-xl border backdrop-blur-sm transition-all duration-200 ease-out focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:ring-offset-2 focus:ring-offset-black/50 disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {loading && (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full mr-2"
        />
      )}
      {children}
    </motion.button>
  )
}
