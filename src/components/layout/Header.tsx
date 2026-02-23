'use client'

interface HeaderProps {
  address: string | null
}

export function Header({ address }: HeaderProps) {
  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-celo to-gooddollar flex items-center justify-center">
            <span className="text-white font-bold text-xl">G</span>
          </div>
          <span className="text-xl font-bold gradient-text">GoodClaw</span>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#claws" className="text-gray-600 hover:text-celo transition-colors">Claws</a>
          <a href="/dashboard" className="text-gray-600 hover:text-celo transition-colors">Dashboard</a>
          <a href="#docs" className="text-gray-600 hover:text-celo transition-colors">Docs</a>
        </nav>
        <div className="flex items-center gap-4">
          {address && (
            <span className="text-sm text-gray-500 hidden sm:block">
              {address.slice(0, 6)}...{address.slice(-4)}
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
