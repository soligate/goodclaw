'use client'

import { ConnectButton } from '@/components/wallet/ConnectButton'

export function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-20 text-center">
      <div className="inline-block mb-6 px-4 py-2 rounded-full bg-celo/10 border border-celo/20">
        <span className="text-celo text-sm font-medium">Powered by Celo & GoodDollar</span>
      </div>
      <h1 className="text-5xl md:text-7xl font-bold mb-6">
        <span className="gradient-text">AI Agents</span>
        <br />
        <span className="text-gray-900">for the Real World</span>
      </h1>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
        Pay G$ to trigger autonomous AI agents called Claws that execute real-world tasks
        on GitHub, ClickUp, Twitter, and more.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <ConnectButton />
        <a
          href="#claws"
          className="px-8 py-4 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:border-celo hover:text-celo transition-colors"
        >
          Browse Claws
        </a>
      </div>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <div className="card-gradient rounded-2xl p-6">
          <div className="text-4xl font-bold gradient-text mb-2">3+</div>
          <div className="text-gray-600">Active Claws</div>
        </div>
        <div className="card-gradient rounded-2xl p-6">
          <div className="text-4xl font-bold gradient-text mb-2">G$</div>
          <div className="text-gray-600">Pay with GoodDollar</div>
        </div>
        <div className="card-gradient rounded-2xl p-6">
          <div className="text-4xl font-bold gradient-text mb-2">AI</div>
          <div className="text-gray-600">LangChain Powered</div>
        </div>
      </div>
    </section>
  )
}
