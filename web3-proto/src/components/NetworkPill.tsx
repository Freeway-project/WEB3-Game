'use client'

import { useChainId } from 'wagmi'
import { baseSepolia } from 'wagmi/chains'

export function NetworkPill() {
  const chainId = useChainId()
  const isCorrectNetwork = chainId === baseSepolia.id

  return (
    <div className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs border ${
      isCorrectNetwork 
        ? 'border-blue-500/20 bg-blue-500/10 text-blue-400' 
        : 'border-amber-500/20 bg-amber-500/10 text-amber-400'
    }`}>
      {isCorrectNetwork ? 'Base Sepolia' : 'Wrong network'}
    </div>
  )
}