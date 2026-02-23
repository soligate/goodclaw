export interface Claw {
  id: string
  name: string
  type: 'dev' | 'admin' | 'social'
  description: string
  price: string
  capabilities: string[]
  tools: ClawTool[]
  owner: string
  active: boolean
}

export interface ClawTool {
  name: string
  description: string
  parameters: Record<string, string>
}

export interface Task {
  id: string
  clawId: string
  requester: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  payload: Record<string, unknown>
  result?: Record<string, unknown>
  txHash?: string
  createdAt: Date
  completedAt?: Date
}
