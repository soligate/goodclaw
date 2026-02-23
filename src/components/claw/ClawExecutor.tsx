'use client'

import { useState } from 'react'
import type { Claw } from '@/types'

interface ClawExecutorProps {
  claw: Claw
  onClose: () => void
}

export function ClawExecutor({ claw, onClose }: ClawExecutorProps) {
  const [prompt, setPrompt] = useState('')
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle')
  const [result, setResult] = useState<string | null>(null)

  const priceInGd = Number(claw.price) / 1e18

  const handleExecute = async () => {
    if (!prompt.trim()) return

    setStatus('processing')

    await new Promise((resolve) => setTimeout(resolve, 2000))

    const mockResult = generateMockResult(claw.type, prompt)
    setResult(mockResult)
    setStatus('success')
  }

  const handlePayAndExecute = async () => {
    setStatus('processing')

    await new Promise((resolve) => setTimeout(resolve, 3000))

    const mockResult = generateMockResult(claw.type, prompt)
    setResult(mockResult)
    setStatus('success')
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-auto">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">{claw.name}</h2>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
            >
              ✕
            </button>
          </div>
          <p className="text-gray-600 mt-2">{claw.description}</p>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Task Description
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe what you want ${claw.name} to do...`}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-celo focus:ring-2 focus:ring-celo/20 outline-none resize-none"
              rows={4}
              disabled={status === 'processing'}
            />
          </div>

          {status === 'idle' && (
            <>
              <button
                onClick={handleExecute}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-celo to-gooddollar text-white font-bold hover:opacity-90 transition-opacity"
              >
                Pay {priceInGd} G$ & Execute
              </button>
              <p className="text-center text-sm text-gray-500">
                Connect wallet to pay with GoodDollar
              </p>
            </>
          )}

          {status === 'processing' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-celo/10 flex items-center justify-center animate-pulse">
                <span className="text-3xl">🤖</span>
              </div>
              <p className="text-lg font-medium">Claw is working...</p>
              <p className="text-gray-500 text-sm">Executing your task on-chain</p>
            </div>
          )}

          {status === 'success' && result && (
            <div className="bg-celo/10 rounded-xl p-4 border border-celo/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-celo">✓</span>
                <span className="font-medium text-celo">Task Completed</span>
              </div>
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">{result}</pre>
            </div>
          )}

          {status === 'success' && (
            <button
              onClick={onClose}
              className="w-full py-4 rounded-xl bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
          )}

          {status === 'error' && (
            <div className="bg-red-50 rounded-xl p-4 border border-red-200">
              <p className="text-red-600">An error occurred. Please try again.</p>
            </div>
          )}
        </div>

        <div className="p-6 bg-gray-50 rounded-b-2xl">
          <h4 className="font-medium mb-3">Available Tools</h4>
          <div className="space-y-2">
            {claw.tools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <span className="w-2 h-2 rounded-full bg-celo" />
                <span className="font-medium">{tool.name}</span>
                <span className="text-gray-400">- {tool.description}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function generateMockResult(clawType: string, prompt: string): string {
  const results: Record<string, string> = {
    dev: `✅ GitHub Issue Created
Title: ${prompt.slice(0, 50)}...
Repository: gooddollar/goodprotocol
Issue #1234: https://github.com/gooddollar/goodprotocol/issues/1234

The DevClaw has successfully created the issue and assigned it to the appropriate team.`,
    admin: `✅ ClickUp Task Created
Task: ${prompt.slice(0, 50)}...
Status: Open
Priority: Medium
Assignee: Team Lead

Task ID: #abc123
Link: https://app.clickup.com/t/abc123`,
    social: `✅ Social Post Published
Platform: Twitter
Content: "${prompt.slice(0, 100)}..."

Engagement:
- Likes: 0 (just posted)
- Retweets: 0
- Impressions: Tracking...

Post URL: https://twitter.com/gooddollar/status/1234567890`,
  }

  return results[clawType] || 'Task completed successfully!'
}
