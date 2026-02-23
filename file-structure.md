# GoodClaw File Structure

## Project Root

```
goodclaw/
├── contracts/                    # Solidity Smart Contracts
│   ├── src/
│   │   ├── GoodClaw.sol         # Main contract (ERC-677 receiver)
│   │   ├── interfaces/
│   │   │   ├── IERC677Receiver.sol
│   │   │   └── IGoodClaw.sol
│   │   └── libraries/
│   │       └── TaskEncoder.sol
│   ├── test/
│   │   ├── GoodClaw.t.sol
│   │   └── integration.t.sol
│   ├── script/
│   │   └── Deploy.s.sol
│   └── foundry.toml
│
├── functions/                    # Firebase Functions (Backend)
│   ├── src/
│   │   ├── index.ts             # Function exports
│   │   ├── webhook/
│   │   │   └── thirdweb.ts      # Thirdweb Engine webhook handler
│   │   ├── dispatcher/
│   │   │   ├── index.ts         # Task dispatcher
│   │   │   └── queue.ts         # Task queue management
│   │   ├── claws/
│   │   │   ├── base.ts          # Base Claw agent class
│   │   │   ├── dev.ts           # DevClaw (GitHub)
│   │   │   ├── admin.ts         # AdminClaw (ClickUp)
│   │   │   └── social.ts        # SocialClaw (Twitter/Telegram)
│   │   ├── integrations/
│   │   │   ├── github.ts
│   │   │   ├── clickup.ts
│   │   │   ├── twitter.ts
│   │   │   └── telegram.ts
│   │   └── utils/
│   │       ├── crypto.ts
│   │       ├── validation.ts
│   │       └── encoding.ts
│   ├── package.json
│   └── tsconfig.json
│
├── src/                          # Next.js Application
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx             # Landing page
│   │   ├── claws/
│   │   │   ├── page.tsx         # Claw marketplace
│   │   │   └── [id]/
│   │   │       └── page.tsx     # Claw detail page
│   │   ├── dashboard/
│   │   │   └── page.tsx         # User dashboard
│   │   └── api/
│   │       ├── webhook/
│   │       │   └── route.ts
│   │       ├── claws/
│   │       │   └── route.ts
│   │       └── tasks/
│   │           └── [id]/
│   │               └── route.ts
│   ├── components/
│   │   ├── ui/
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── modal.tsx
│   │   │   └── input.tsx
│   │   ├── claw/
│   │   │   ├── ClawCard.tsx
│   │   │   ├── ClawList.tsx
│   │   │   └── ClawExecutor.tsx
│   │   ├── task/
│   │   │   ├── TaskStatus.tsx
│   │   │   └── TaskHistory.tsx
│   │   ├── wallet/
│   │   │   ├── ConnectButton.tsx
│   │   │   └── Balance.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       ├── Footer.tsx
│   │       └── Sidebar.tsx
│   ├── lib/
│   │   ├── thirdweb.ts          # Thirdweb client config
│   │   ├── firebase.ts          # Firebase client config
│   │   ├── contracts.ts         # Contract addresses & ABIs
│   │   └── constants.ts
│   ├── hooks/
│   │   ├── useClaws.ts
│   │   ├── useTasks.ts
│   │   ├── useWallet.ts
│   │   └── useBalance.ts
│   ├── types/
│   │   ├── claw.ts
│   │   ├── task.ts
│   │   └── api.ts
│   └── styles/
│       └── globals.css
│
├── claws/                        # Claw Definitions (Config)
│   ├── dev-claw.json
│   ├── admin-claw.json
│   └── social-claw.json
│
├── scripts/                      # Utility Scripts
│   ├── deploy-claw.ts           # Register new Claw on-chain
│   ├── seed-dev.ts              # Seed dev data
│   └── verify-deployment.ts
│
├── .env.example
├── .env.local
├── firebase.json
├── firestore.indexes.json
├── firestore.rules
├── next.config.js
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

---

## Key Files Explained

### Smart Contracts

| File | Purpose |
|------|---------|
| `contracts/src/GoodClaw.sol` | Main contract receiving G$ payments |
| `contracts/src/interfaces/IERC677Receiver.sol` | ERC-677 callback interface |
| `contracts/test/GoodClaw.t.sol` | Foundry tests |

### Firebase Functions

| File | Purpose |
|------|---------|
| `functions/src/webhook/thirdweb.ts` | Handles blockchain events |
| `functions/src/dispatcher/index.ts` | Routes tasks to appropriate Claw |
| `functions/src/claws/base.ts` | Abstract LangChain agent base |
| `functions/src/claws/dev.ts` | GitHub integration agent |
| `functions/src/claws/admin.ts` | ClickUp integration agent |
| `functions/src/claws/social.ts` | Twitter/Telegram agent |

### Next.js Frontend

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Landing page with Claw showcase |
| `src/app/claws/page.tsx` | Browse all available Claws |
| `src/app/claws/[id]/page.tsx` | Execute a specific Claw |
| `src/app/dashboard/page.tsx` | User task history |
| `src/components/claw/ClawExecutor.tsx` | Payment + execution UI |
| `src/lib/thirdweb.ts` | Thirdweb SDK configuration |

---

## Claw Definition Schema

```json
// claws/dev-claw.json
{
  "id": "dev-claw-001",
  "name": "DevClaw",
  "type": "dev",
  "description": "GitHub operations agent",
  "price": "100000000000000000000",
  "capabilities": [
    "create_issue",
    "create_pr",
    "vibe_check"
  ],
  "tools": [
    {
      "name": "create_issue",
      "description": "Create a GitHub issue",
      "parameters": {
        "repo": "string",
        "title": "string",
        "body": "string"
      }
    }
  ],
  "owner": "0x...",
  "active": true
}
```

---

## Environment Files

### `.env.example`

```env
# Blockchain
CELO_RPC_URL=https://forno.celo.org
GOODDOLLAR_ADDRESS=0x...
GOODCLAW_CONTRACT_ADDRESS=
THIRDWEB_CLIENT_ID=
THIRDWEB_ENGINE_URL=
THIRDWEB_AUTH_TOKEN=

# Firebase
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=

# AI
OPENAI_API_KEY=

# Integrations
GITHUB_TOKEN=
CLICKUP_API_KEY=
TWITTER_API_KEY=
TWITTER_API_SECRET=
TWITTER_BEARER_TOKEN=
TELEGRAM_BOT_TOKEN=
```

---

## Firebase Configuration

### `firebase.json`

```json
{
  "functions": {
    "source": "functions",
    "runtime": "nodejs20"
  },
  "firestore": {
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  }
}
```

### `firestore.rules`

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /tasks/{taskId} {
      allow read: if request.auth != null;
      allow create: if false;  // Only via Functions
      allow update: if false;
    }
    
    match /claws/{clawId} {
      allow read: if true;
      allow write: if request.auth.token.admin == true;
    }
    
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
  }
}
```

---

## Package Scripts

### `package.json`

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "jest",
    "test:contracts": "cd contracts && forge test",
    "deploy:contracts": "cd contracts && forge script script/Deploy.s.sol --broadcast",
    "deploy:functions": "firebase deploy --only functions",
    "deploy:all": "npm run deploy:contracts && npm run deploy:functions && firebase deploy"
  }
}
```

---

## Quick Start Commands

```bash
# Install dependencies
npm install
cd functions && npm install && cd ..

# Copy environment
cp .env.example .env.local

# Start local dev
npm run dev

# Deploy contracts
npm run deploy:contracts

# Deploy functions
npm run deploy:functions
```
