import { WalletCard } from "@/components/WalletCard";
import { ComingSoonPanel } from "@/components/ComingSoonPanel";

export default function Home() {
  return (
    <main className="min-h-screen p-4">
      <WalletCard />
      <ComingSoonPanel />
    </main>
  );
}
