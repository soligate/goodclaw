export const CLAWS: import('@/types').Claw[] = [
  {
    id: 'dev-claw-001',
    name: 'DevClaw',
    type: 'dev',
    description: 'GitHub operations agent for creating issues, PRs, and code analysis',
    price: '100000000000000000000',
    capabilities: ['create_issue', 'create_pr', 'vibe_check', 'commit_analysis'],
    tools: [
      {
        name: 'create_issue',
        description: 'Create a GitHub issue',
        parameters: { repo: 'string', title: 'string', body: 'string' }
      },
      {
        name: 'create_pr',
        description: 'Create a pull request',
        parameters: { repo: 'string', title: 'string', body: 'string', head: 'string', base: 'string' }
      },
      {
        name: 'vibe_check',
        description: 'Analyze code quality and style',
        parameters: { repo: 'string', path: 'string' }
      }
    ],
    owner: '0x0000000000000000000000000000000000000000',
    active: true
  },
  {
    id: 'admin-claw-001',
    name: 'AdminClaw',
    type: 'admin',
    description: 'ClickUp operations agent for task management and team coordination',
    price: '50000000000000000000',
    capabilities: ['create_task', 'update_task', 'assign_members', 'set_priority'],
    tools: [
      {
        name: 'create_task',
        description: 'Create a ClickUp task',
        parameters: { listId: 'string', name: 'string', description: 'string' }
      },
      {
        name: 'update_task',
        description: 'Update existing task',
        parameters: { taskId: 'string', updates: 'object' }
      }
    ],
    owner: '0x0000000000000000000000000000000000000000',
    active: true
  },
  {
    id: 'social-claw-001',
    name: 'SocialClaw',
    type: 'social',
    description: 'Social media agent for Twitter and Telegram engagement',
    price: '25000000000000000000',
    capabilities: ['post_tweet', 'send_telegram', 'schedule_post', 'engagement_report'],
    tools: [
      {
        name: 'post_tweet',
        description: 'Post a tweet',
        parameters: { text: 'string' }
      },
      {
        name: 'send_telegram',
        description: 'Send Telegram message',
        parameters: { chatId: 'string', message: 'string' }
      }
    ],
    owner: '0x0000000000000000000000000000000000000000',
    active: true
  }
]

export const CELO_RPC_URL = process.env.NEXT_PUBLIC_CELO_RPC_URL || 'https://forno.celo.org'
