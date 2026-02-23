'use client'

import { useState } from 'react'

export function ConnectButton() {
  const [isConnecting, setIsConnecting] = useState(false)
  const [address, setAddress] = useState<string | null>(null)

  const handleConnect = async () => {
    setIsConnecting(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    setAddress('0x' + Array.from({ length: 40 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join(''))

    setIsConnecting(false)
  }

  if (address) {
    return (
      <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-celo/10 border border-celo/20">
        <div className="w-3 h-3 rounded-full bg-celo animate-pulse" />
        <span className="font-medium text-celo">
          {address.slice(0, 6)}...{address.slice(-4)}
        </span>
      </div>
    )
  }

  return (
    <button
      onClick={handleConnect}
      disabled={isConnecting}
      className="px-8 py-4 rounded-xl bg-gradient-to-r from-celo to-gooddollar text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
    >
      {isConnecting ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Connecting...
        </span>
      ) : (
        'Connect Wallet'
      )}
    </button>
  )
}
