# GoodClaw Requirements

## Overview

GoodClaw is an agentic hub for the GoodDollar (G$) ecosystem on Celo. Users pay G$ via `transferAndCall` to trigger autonomous AI agents ("Claws") that execute real-world tasks.

---

## Technical Requirements

### Blockchain Layer

| Requirement | Specification |
|-------------|---------------|
| Network | Celo Mainnet / Alfajores Testnet |
| Token | GoodDollar (G$) - ERC-677 compatible |
| Contract | GoodClaw.sol implementing `tokenFallback` |
| Payment Model | Fixed G$ price per Claw execution |

### Smart Contract Features

- [ ] ERC-677 Receiver interface implementation
- [ ] `onTokenTransfer` handler with task decoding
- [ ] `AgentTaskRequested` event emission
- [ ] Price registry per Claw type
- [ ] Owner-controlled Claw registration
- [ ] Emergency pause functionality

### Backend Infrastructure

| Component | Technology |
|-----------|------------|
| Orchestrator | Thirdweb Engine / Viem listener |
| Runtime | Firebase Functions (Node.js) |
| Agent Framework | LangChain |
| Database | Firestore |
| Authentication | Firebase Auth |

### Thirdweb Engine Integration

- [ ] Webhook for `AgentTaskRequested` event
- [ ] Transaction monitoring
- [ ] Gasless transaction support (optional)
- [ ] Contract read/write abstraction

---

## Claw Agent Requirements

### DevClaw (GitHub Operations)

| Capability | Description |
|------------|-------------|
| Create Issue | Open new GitHub issues |
| Create PR | Submit pull requests |
| Vibe Check | Analyze code quality/style |
| Commit Analysis | Review commit messages |

**Required APIs:** GitHub REST/GraphQL API

### AdminClaw (ClickUp Operations)

| Capability | Description |
|------------|-------------|
| Create Task | New task in workspace |
| Update Task | Modify existing tasks |
| Assign Members | Delegate to team members |
| Set Priority | Adjust task priority |

**Required APIs:** ClickUp API v2

### SocialClaw (Social Media)

| Capability | Description |
|------------|-------------|
| Twitter Post | Create tweets |
| Telegram Message | Send channel messages |
| Schedule Post | Delayed posting |
| Engagement Report | Analyze metrics |

**Required APIs:** Twitter API v2, Telegram Bot API

---

## Security Requirements

- [ ] Input validation on all payloads
- [ ] Rate limiting per address
- [ ] API key encryption in Firestore
- [ ] Signature verification for webhooks
- [ ] PII handling compliance

---

## Performance Requirements

| Metric | Target |
|--------|--------|
| Task acknowledgment | < 5 seconds |
| Claw execution | < 60 seconds |
| Event processing | 99.9% reliability |
| Concurrent tasks | 100+ |

---

## Dependencies

```json
{
  "dependencies": {
    "thirdweb": "^5.0.0",
    "viem": "^2.0.0",
    "langchain": "^0.1.0",
    "@langchain/openai": "^0.1.0",
    "firebase-admin": "^12.0.0",
    "firebase-functions": "^4.0.0",
    "@octokit/rest": "^20.0.0",
    "@clickup/rest-api": "^1.0.0",
    "twitter-api-v2": "^1.15.0"
  }
}
```

---

## Environment Variables

```env
# Blockchain
CELO_RPC_URL=
GOODDOLLAR_ADDRESS=
GOODCLAW_CONTRACT_ADDRESS=
THIRDWEB_ENGINE_URL=
THIRDWEB_AUTH_TOKEN=

# Firebase
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=

# AI
OPENAI_API_KEY=

# Integrations
GITHUB_TOKEN=
CLICKUP_API_KEY=
TWITTER_API_KEY=
TWITTER_API_SECRET=
TELEGRAM_BOT_TOKEN=
```

---

## Success Criteria

1. User can pay G$ and trigger a Claw successfully
2. Claw executes the requested task via API
3. User receives confirmation of completion
4. All transactions are verifiable on-chain
