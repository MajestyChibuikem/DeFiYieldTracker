import React from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: React.ReactNode
  className?: string
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  icon,
  className,
  ...props
}) => {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-white/80">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50">
            {icon}
          </div>
        )}
        <input
          className={cn(
            'w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl backdrop-blur-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all duration-200',
            icon && 'pl-10',
            error && 'border-error-500 focus:ring-error-500/50 focus:border-error-500/50',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-sm text-error-500">{error}</p>
      )}
    </div>
  )
}
