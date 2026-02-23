# GoodClaw System Architecture

## High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        USER / CLIENT                            │
│                   (Next.js Web Application)                     │
└─────────────────────────┬───────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────────┐
│                     LAYER 1: ON-CHAIN                           │
│  ┌─────────────────┐    ┌─────────────────┐                    │
│  │   G$ Token      │───▶│  GoodClaw.sol   │                    │
│  │  (ERC-677)      │    │  (Receiver)     │                    │
│  └─────────────────┘    └────────┬────────┘                    │
│                                  │ AgentTaskRequested Event     │
└──────────────────────────────────┼──────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                   LAYER 2: ORCHESTRATOR                         │
│  ┌─────────────────┐    ┌─────────────────┐                    │
│  │ Thirdweb Engine │───▶│   Dispatcher    │                    │
│  │   Webhook       │    │  (Node.js)      │                    │
│  └─────────────────┘    └────────┬────────┘                    │
│                                  │ Spawn Claw                   │
└──────────────────────────────────┼──────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────┐
│                   LAYER 3: EXECUTION                            │
│  ┌──────────┐    ┌──────────┐    ┌──────────┐                  │
│  │ DevClaw  │    │AdminClaw │    │SocialClaw│                  │
│  │ (GitHub) │    │(ClickUp) │    │(Twitter) │                  │
│  └────┬─────┘    └────┬─────┘    └────┬─────┘                  │
│       │               │               │                         │
│       └───────────────┴───────────────┘                         │
│                       │                                         │
│                       ▼                                         │
│              ┌─────────────────┐                               │
│              │   LangChain     │                               │
│              │   Agent Core    │                               │
│              └─────────────────┘                               │
└─────────────────────────────────────────────────────────────────┘
```

---

## Layer 1: On-Chain Trigger (Celo)

### GoodClaw.sol Contract

```solidity
// Simplified structure
contract GoodClaw is ERC677Receiver {
    
    struct Claw {
        address owner;
        uint256 price;        // G$ price in wei
        bool active;
        string metadataURI;   // IPFS hash with Claw definition
    }
    
    mapping(bytes32 => Claw) public claws;
    
    event AgentTaskRequested(
        bytes32 indexed clawId,
        address indexed requester,
        uint256 amount,
        bytes payload
    );
    
    function onTokenTransfer(
        address from,
        uint256 amount,
        bytes calldata data
    ) external override {
        // 1. Decode clawId + payload from data
        // 2. Validate G$ amount matches claw price
        // 3. Emit AgentTaskRequested event
        // 4. Store task record
    }
}
```

### Data Encoding Format

```
┌─────────────┬──────────────────────────────────────┐
│   Bytes     │              Content                 │
├─────────────┼──────────────────────────────────────┤
│  0-32       │  Claw ID (bytes32)                   │
│  32-N       │  ABI-encoded task parameters         │
└─────────────┴──────────────────────────────────────┘
```

---

## Layer 2: Orchestrator

### Thirdweb Engine Webhook Handler

```typescript
// Firebase Function: webhookListener
export const handleClawEvent = functions.https.onRequest(
  async (req, res) => {
    const { event, data } = req.body;
    
    if (event === 'AgentTaskRequested') {
      await dispatchClaw({
        clawId: data.clawId,
        requester: data.requester,
        payload: data.payload
      });
    }
    
    res.status(200).send('OK');
  }
);
```

### Dispatcher Logic

```typescript
async function dispatchClaw(task: TaskRequest) {
  // 1. Fetch Claw definition from registry
  const claw = await getClawDefinition(task.clawId);
  
  // 2. Create task record in Firestore
  const taskId = await createTaskRecord(task);
  
  // 3. Queue Claw execution
  await clawQueue.add({
    taskId,
    clawType: claw.type,
    payload: decodePayload(task.payload)
  });
}
```

---

## Layer 3: Execution Layer

### LangChain Agent Structure

```typescript
// Base Claw Agent
abstract class BaseClawAgent {
  protected llm: ChatOpenAI;
  protected tools: DynamicTool[];
  
  async execute(task: ClawTask): Promise<ClawResult> {
    const executor = AgentExecutor.fromAgentAndTools({
      agent: this.createAgent(),
      tools: this.tools,
    });
    
    return executor.invoke({ input: task.prompt });
  }
  
  abstract createAgent(): AgentAction;
  abstract getTools(): DynamicTool[];
}
```

### DevClaw Implementation

```typescript
class DevClawAgent extends BaseClawAgent {
  getTools(): DynamicTool[] {
    return [
      new DynamicTool({
        name: 'create_issue',
        description: 'Create a GitHub issue',
        func: async (input) => {
          return this.github.issues.create(JSON.parse(input));
        }
      }),
      new DynamicTool({
        name: 'create_pr',
        description: 'Create a pull request',
        func: async (input) => {
          return this.github.pulls.create(JSON.parse(input));
        }
      }),
      new DynamicTool({
        name: 'vibe_check',
        description: 'Analyze code quality',
        func: async (input) => {
          return this.analyzeCode(input);
        }
      })
    ];
  }
}
```

### AdminClaw Implementation

```typescript
class AdminClawAgent extends BaseClawAgent {
  getTools(): DynamicTool[] {
    return [
      new DynamicTool({
        name: 'create_task',
        description: 'Create ClickUp task',
        func: async (input) => {
          return this.clickup.tasks.create(JSON.parse(input));
        }
      }),
      new DynamicTool({
        name: 'update_task',
        description: 'Update existing task',
        func: async (input) => {
          return this.clickup.tasks.update(JSON.parse(input));
        }
      })
    ];
  }
}
```

### SocialClaw Implementation

```typescript
class SocialClawAgent extends BaseClawAgent {
  getTools(): DynamicTool[] {
    return [
      new DynamicTool({
        name: 'post_tweet',
        description: 'Post a tweet',
        func: async (input) => {
          return this.twitter.v2.tweet(input);
        }
      }),
      new DynamicTool({
        name: 'send_telegram',
        description: 'Send Telegram message',
        func: async (input) => {
          const { chatId, message } = JSON.parse(input);
          return this.telegram.sendMessage(chatId, message);
        }
      })
    ];
  }
}
```

---

## Data Flow Diagram

```
User Action                On-Chain                 Backend                External API
    │                         │                        │                       │
    │  1. Pay G$ + data       │                        │                       │
    ├────────────────────────▶│                        │                       │
    │                         │                        │                       │
    │                         │  2. Emit Event         │                       │
    │                         ├───────────────────────▶│                       │
    │                         │                        │                       │
    │                         │                        │  3. Validate & Queue  │
    │                         │                        ├──────────┐            │
    │                         │                        │          │            │
    │                         │                        │◀─────────┘            │
    │                         │                        │                       │
    │                         │                        │  4. Execute Claw      │
    │                         │                        ├──────────────────────▶│
    │                         │                        │                       │
    │                         │                        │  5. API Response      │
    │                         │                        │◀──────────────────────┤
    │                         │                        │                       │
    │  6. Notification        │                        │                       │
    │◀────────────────────────┼────────────────────────┤                       │
    │                         │                        │                       │
```

---

## Database Schema (Firestore)

```
/tasks/{taskId}
├── clawId: string
├── requester: string
├── status: "pending" | "running" | "completed" | "failed"
├── payload: object
├── result: object
├── txHash: string
├── createdAt: timestamp
└── completedAt: timestamp

/claws/{clawId}
├── type: "dev" | "admin" | "social"
├── name: string
├── description: string
├── price: number
├── active: boolean
├── owner: string
└── config: object

/users/{address}
├── nonce: string
├── tasks: string[]
└── preferences: object
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/webhook` | Thirdweb Engine webhook |
| GET | `/api/claws` | List available Claws |
| GET | `/api/claws/:id` | Get Claw details |
| GET | `/api/tasks/:id` | Get task status |
| GET | `/api/tasks/user/:address` | Get user tasks |
| POST | `/api/auth/verify` | Verify signature |

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    VERCEL (Frontend)                    │
│  ┌─────────────────────────────────────────────────┐   │
│  │              Next.js Application                │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                FIREBASE (Backend + Functions)           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Firestore  │  │   Functions  │  │  Auth + SDK  │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                    CELO BLOCKCHAIN                      │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │  G$ Token    │  │ GoodClaw.sol │                    │
│  └──────────────┘  └──────────────┘                    │
└─────────────────────────────────────────────────────────┘
```
