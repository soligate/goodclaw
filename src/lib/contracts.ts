import { celo, celoAlfajoresTestnet } from 'thirdweb/chains'

export const CELO_CHAIN = process.env.NEXT_PUBLIC_NETWORK === 'mainnet' ? celo : celoAlfajoresTestnet

export const GOODDOLLAR_ADDRESS = process.env.NEXT_PUBLIC_GOODDOLLAR_ADDRESS || '0x62D5B6A3E7D7C7B09C4C1E7C4E7E3D9C7F8E9A1B'

export const GOODCLAW_ADDRESS = process.env.NEXT_PUBLIC_GOODCLAW_CONTRACT_ADDRESS || ''

export const GOODCLAW_ABI = [
  {
    inputs: [
      { name: 'from', type: 'address' },
      { name: 'amount', type: 'uint256' },
      { name: 'data', type: 'bytes' }
    ],
    name: 'onTokenTransfer',
    outputs: [{ name: '', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function'
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'clawId', type: 'bytes32' },
      { indexed: true, name: 'requester', type: 'address' },
      { indexed: false, name: 'amount', type: 'uint256' },
      { indexed: false, name: 'payload', type: 'bytes' }
    ],
    name: 'AgentTaskRequested',
    type: 'event'
  },
  {
    inputs: [{ name: 'clawId', type: 'bytes32' }],
    name: 'claws',
    outputs: [
      { name: 'owner', type: 'address' },
      { name: 'price', type: 'uint256' },
      { name: 'active', type: 'bool' },
      { name: 'metadataURI', type: 'string' }
    ],
    stateMutability: 'view',
    type: 'function'
  }
] as const

export const ERC677_ABI = [
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
      { name: 'data', type: 'bytes' }
    ],
    name: 'transferAndCall',
    outputs: [{ name: 'success', type: 'bool' }],
    stateMutability: 'nonpayable',
    type: 'function'
  },
  {
    inputs: [{ name: 'account', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function'
  }
] as const
