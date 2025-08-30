'use client'

import { useAccount, useChainId } from 'wagmi'
import { baseSepolia } from 'wagmi/chains'
import { formatAddress } from '@/lib/utils'

export function WalletCard() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const isCorrectNetwork = chainId === baseSepolia.id

  const getStatus = () => {
    if (!isConnected) return 'Not connected'
    if (!isCorrectNetwork) return 'Wrong network'
    return 'Connected'
  }

  const copyAddress = () => {
    if (address) {
      navigator.clipboard.writeText(address)
    }
  }

  const explorerUrl = address ? `https://sepolia.basescan.org/address/${address}` : '#'
  const isExplorerEnabled = isConnected && address

  return (
    <div className="max-w-xl mx-auto mt-6 rounded-xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold mb-4">Wallet</h2>
      
      <div className="space-y-3">
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Status:</span>
          <span className="text-sm">{getStatus()}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground">Address:</span>
          <div className="flex items-center gap-2">
            <span className="text-sm">
              {address ? formatAddress(address) : '—'}
            </span>
            {address && (
              <button
                onClick={copyAddress}
                className="text-xs text-primary hover:text-blue-400 transition-colors"
              >
                Copy
              </button>
            )}
          </div>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Network:</span>
          <div className="flex items-center gap-2">
            <span className="text-sm">
              {isConnected && isCorrectNetwork ? 'Base Sepolia (84532)' : isConnected ? `Chain ${chainId}` : '—'}
            </span>
            {isConnected && (
              <div className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs border ${
                isCorrectNetwork 
                  ? 'border-blue-500/20 bg-blue-500/10 text-blue-400' 
                  : 'border-amber-500/20 bg-amber-500/10 text-amber-400'
              }`}>
                {isCorrectNetwork ? '✅ Base Sepolia' : '⚠️ Wrong network'}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground">Balance:</span>
          <span className="text-sm">—</span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t">
        <div className="flex justify-between items-center">
          <a
            href={explorerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm transition-colors ${
              isExplorerEnabled 
                ? 'text-primary hover:text-blue-400 hover:underline' 
                : 'text-muted-foreground cursor-not-allowed'
            }`}
            onClick={(e) => !isExplorerEnabled && e.preventDefault()}
            title={!isExplorerEnabled ? 'Connect your wallet to view' : undefined}
          >
            View on Basescan
          </a>
          {!isCorrectNetwork && isConnected && (
            <span className="text-xs text-muted-foreground">
              Please switch to Base Sepolia
            </span>
          )}
        </div>
      </div>
    </div>
  )
}