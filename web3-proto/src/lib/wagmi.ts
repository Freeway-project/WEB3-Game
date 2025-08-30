import { createConfig, http } from 'wagmi'
import { baseSepolia } from 'wagmi/chains'
import { injected, coinbaseWallet, walletConnect } from 'wagmi/connectors'

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID
const rpcUrl = process.env.NEXT_PUBLIC_RPC_URL || 'https://sepolia.base.org'

export const wagmiConfig = createConfig({
  chains: [baseSepolia],
  ssr: true,
  transports: {
    [baseSepolia.id]: http(rpcUrl),
  },
  connectors: [
    injected(),
    coinbaseWallet({ appName: 'Web3 Proto' }),
    ...(projectId ? [walletConnect({ projectId })] : []),
  ],
})