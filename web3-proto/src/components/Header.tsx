'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { NetworkPill } from './NetworkPill'

export function Header() {
  return (
    <header className="sticky top-0 z-50 h-16 flex items-center justify-between px-6 border-b border-border backdrop-blur bg-background/80">
      <div className="font-semibold text-xl">
        Web3 Game
      </div>
      <div className="flex items-center gap-4">
        <NetworkPill />
        <ConnectButton />
      </div>
    </header>
  )
}