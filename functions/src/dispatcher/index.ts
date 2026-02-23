import * as admin from 'firebase-admin'
import { DevClawAgent } from '../claws/dev'
import { AdminClawAgent } from '../claws/admin'
import { SocialClawAgent } from '../claws/social'
import { BaseClawAgent, ClawTask } from '../claws/base'

const db = admin.firestore()

interface DispatchRequest {
  taskId: string
  clawId: string
  requester: string
  payload: string
}

const clawAgents: Record<string, new () => BaseClawAgent> = {
  dev: DevClawAgent,
  admin: AdminClawAgent,
  social: SocialClawAgent,
}

export async function dispatchClaw(request: DispatchRequest): Promise<void> {
  const taskRef = db.collection('tasks').doc(request.taskId)

  try {
    const clawDoc = await db.collection('claws').doc(request.clawId).get()
    
    if (!clawDoc.exists) {
      throw new Error(`Claw ${request.clawId} not found`)
    }

    const clawData = clawDoc.data()
    const clawType = clawData?.type || 'dev'

    await taskRef.update({ status: 'running' })

    const AgentClass = clawAgents[clawType] || DevClawAgent
    const agent = new AgentClass()

    let payload: Record<string, unknown>
    try {
      payload = JSON.parse(
        Buffer.from(request.payload.slice(2), 'hex').toString('utf-8')
      )
    } catch {
      payload = { raw: request.payload }
    }

    const task: ClawTask = {
      taskId: request.taskId,
      clawId: request.clawId,
      requester: request.requester,
      prompt: (payload.prompt as string) || (payload.task as string) || '',
      params: payload,
    }

    const result = await agent.execute(task)

    await taskRef.update({
      status: 'completed',
      result,
      completedAt: admin.firestore.FieldValue.serverTimestamp(),
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    
    await taskRef.update({
      status: 'failed',
      result: { error: errorMessage },
      completedAt: admin.firestore.FieldValue.serverTimestamp(),
    })

    throw error
  }
}
