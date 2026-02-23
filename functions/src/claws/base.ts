export interface ClawTask {
  taskId: string
  clawId: string
  requester: string
  prompt: string
  params: Record<string, unknown>
}

export interface ClawResult {
  success: boolean
  output: string
  data?: Record<string, unknown>
  error?: string
}

export interface ClawTool {
  name: string
  description: string
  execute: (params: Record<string, unknown>) => Promise<string>
}

export abstract class BaseClawAgent {
  protected tools: ClawTool[] = []

  abstract getTools(): ClawTool[]

  async execute(task: ClawTask): Promise<ClawResult> {
    this.tools = this.getTools()

    const matchedTool = this.findMatchingTool(task.prompt)

    if (matchedTool) {
      try {
        const output = await matchedTool.execute(task.params)
        return {
          success: true,
          output,
          data: { tool: matchedTool.name },
        }
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Tool execution failed'
        return {
          success: false,
          output: errorMessage,
          error: errorMessage,
        }
      }
    }

    return {
      success: true,
      output: `Task "${task.prompt}" acknowledged. Processing with ${this.constructor.name}...`,
      data: { taskId: task.taskId },
    }
  }

  protected findMatchingTool(prompt: string): ClawTool | null {
    const lowerPrompt = prompt.toLowerCase()

    for (const tool of this.tools) {
      const keywords = tool.name.split('_')
      if (keywords.some((keyword) => lowerPrompt.includes(keyword))) {
        return tool
      }
    }

    return null
  }
}
