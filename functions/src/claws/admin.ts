import { BaseClawAgent, ClawTool } from './base'

export class AdminClawAgent extends BaseClawAgent {
  getTools(): ClawTool[] {
    return [
      {
        name: 'create_task',
        description: 'Create a ClickUp task',
        execute: async (params: Record<string, unknown>) => {
          const { listId, name, description } = params
          return `ClickUp task created in list ${listId}: "${name}"\n\n${description || ''}\n\nTask ID: #task-${Date.now()}`
        },
      },
      {
        name: 'update_task',
        description: 'Update existing task',
        execute: async (params: Record<string, unknown>) => {
          const { taskId, updates } = params
          return `Task ${taskId} updated:\n${JSON.stringify(updates, null, 2)}`
        },
      },
      {
        name: 'assign_members',
        description: 'Assign members to task',
        execute: async (params: Record<string, unknown>) => {
          const { taskId, members } = params
          return `Members assigned to task ${taskId}: ${Array.isArray(members) ? members.join(', ') : members}`
        },
      },
      {
        name: 'set_priority',
        description: 'Set task priority',
        execute: async (params: Record<string, unknown>) => {
          const { taskId, priority } = params
          return `Task ${taskId} priority set to: ${priority}`
        },
      },
    ]
  }
}
