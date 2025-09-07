'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import { GlassCard } from '@/components/ui/GlassCard'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const chartData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Portfolio Value',
      data: [25000, 28000, 32000, 35000, 38000, 42000, 45000, 48000, 52000, 55000, 58000, 62000],
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderWidth: 2,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: 'rgb(59, 130, 246)',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointRadius: 4,
      pointHoverRadius: 6,
    },
    {
      label: 'Benchmark (S&P 500)',
      data: [24000, 26000, 28000, 30000, 32000, 34000, 36000, 38000, 40000, 42000, 44000, 46000],
      borderColor: 'rgba(156, 163, 175, 0.5)',
      backgroundColor: 'rgba(156, 163, 175, 0.05)',
      borderWidth: 1,
      fill: false,
      tension: 0.4,
      pointBackgroundColor: 'rgba(156, 163, 175, 0.5)',
      pointBorderColor: '#fff',
      pointBorderWidth: 1,
      pointRadius: 2,
      pointHoverRadius: 4,
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top' as const,
      labels: {
        color: 'rgba(255, 255, 255, 0.8)',
        font: {
          size: 12,
        },
        usePointStyle: true,
        pointStyle: 'circle',
      },
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: 'rgba(255, 255, 255, 0.9)',
      bodyColor: 'rgba(255, 255, 255, 0.8)',
      borderColor: 'rgba(255, 255, 255, 0.1)',
      borderWidth: 1,
      cornerRadius: 8,
      displayColors: true,
      callbacks: {
        label: function(context: any) {
          return `${context.dataset.label}: $${context.parsed.y.toLocaleString()}`
        },
      },
    },
  },
  scales: {
    x: {
      grid: {
        color: 'rgba(255, 255, 255, 0.1)',
        drawBorder: false,
      },
      ticks: {
        color: 'rgba(255, 255, 255, 0.6)',
        font: {
          size: 11,
        },
      },
    },
    y: {
      grid: {
        color: 'rgba(255, 255, 255, 0.1)',
        drawBorder: false,
      },
      ticks: {
        color: 'rgba(255, 255, 255, 0.6)',
        font: {
          size: 11,
        },
        callback: function(value: any) {
          return '$' + value.toLocaleString()
        },
      },
    },
  },
  interaction: {
    intersect: false,
    mode: 'index' as const,
  },
}

export const PortfolioChart: React.FC = () => {
  return (
    <GlassCard variant="elevated">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">Portfolio Performance</h2>
        <p className="text-white/60">12-month performance overview</p>
      </div>
      
      <div className="h-80">
        <Line data={chartData} options={chartOptions} />
      </div>
      
      <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/10">
        <div className="text-center">
          <p className="text-white/60 text-sm">Total Return</p>
          <p className="text-2xl font-bold text-success-500">+148%</p>
        </div>
        <div className="text-center">
          <p className="text-white/60 text-sm">Best Month</p>
          <p className="text-2xl font-bold text-primary-500">+12.5%</p>
        </div>
        <div className="text-center">
          <p className="text-white/60 text-sm">Volatility</p>
          <p className="text-2xl font-bold text-warning-500">8.2%</p>
        </div>
      </div>
    </GlassCard>
  )
}
