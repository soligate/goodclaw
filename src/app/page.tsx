'use client'

import { useState } from 'react'
import { ConnectButton } from '@/components/wallet/ConnectButton'
import { ClawList } from '@/components/claw/ClawList'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/layout/Hero'

export default function Home() {
  const [address, setAddress] = useState<string | null>(null)

  return (
    <main className="min-h-screen">
      <Header address={address} />
      <Hero />
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8 text-center">
          Available <span className="gradient-text">Claws</span>
        </h2>
        <ClawList />
      </section>
    </main>
  )
}
