import { Claw } from './claw'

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

export interface ApiClawsResponse {
  claws: Claw[]
}

export interface ApiTaskResponse {
  task: Task
}

export interface ApiTasksResponse {
  tasks: Task[]
}
