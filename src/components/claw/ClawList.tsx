'use client'

import { useState } from 'react'
import { CLAWS } from '@/lib/constants'
import { ClawCard } from './ClawCard'
import { ClawExecutor } from './ClawExecutor'
import type { Claw } from '@/types'

export function ClawList() {
  const [selectedClaw, setSelectedClaw] = useState<Claw | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CLAWS.map((claw) => (
          <ClawCard
            key={claw.id}
            claw={claw}
            onSelect={() => setSelectedClaw(claw)}
          />
        ))}
      </div>
      {selectedClaw && (
        <ClawExecutor
          claw={selectedClaw}
          onClose={() => setSelectedClaw(null)}
        />
      )}
    </>
  )
}
