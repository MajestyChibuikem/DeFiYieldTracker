import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  variant?: 'default' | 'elevated' | 'subtle'
  hover?: boolean
  className?: string
}

const variants = {
  default: 'bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl',
  elevated: 'bg-white/15 backdrop-blur-2xl border border-white/30 shadow-2xl',
  subtle: 'bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg',
}

const hoverVariants = {
  default: 'hover:bg-white/15 hover:border-white/30 hover:shadow-2xl',
  elevated: 'hover:bg-white/20 hover:border-white/40 hover:shadow-3xl',
  subtle: 'hover:bg-white/10 hover:border-white/20 hover:shadow-xl',
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'default',
  hover = true,
  className,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={cn(
        'rounded-2xl p-6 transition-all duration-300 ease-out',
        variants[variant],
        hover && hoverVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
