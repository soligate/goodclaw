'use client'

import type { Claw } from '@/types'

interface ClawCardProps {
  claw: Claw
  onSelect: () => void
}

const typeColors = {
  dev: 'from-purple-500 to-indigo-500',
  admin: 'from-blue-500 to-cyan-500',
  social: 'from-pink-500 to-rose-500',
}

const typeIcons = {
  dev: '💻',
  admin: '📋',
  social: '📢',
}

export function ClawCard({ claw, onSelect }: ClawCardProps) {
  const priceInGd = Number(claw.price) / 1e18

  return (
    <div className="card-gradient rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer group">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${typeColors[claw.type]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <span className="text-2xl">{typeIcons[claw.type]}</span>
      </div>
      <h3 className="text-xl font-bold mb-2">{claw.name}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{claw.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {claw.capabilities.slice(0, 3).map((cap) => (
          <span
            key={cap}
            className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-600"
          >
            {cap.replace('_', ' ')}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold gradient-text">{priceInGd} G$</span>
        <button
          onClick={onSelect}
          className="px-4 py-2 rounded-lg bg-celo text-white font-medium hover:bg-celo-dark transition-colors"
        >
          Execute
        </button>
      </div>
    </div>
  )
}
