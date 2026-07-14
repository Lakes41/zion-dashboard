import React from 'react';
import { Layout } from '@/components/Layout';
import { BalanceCard } from '@/components/BalanceCard';
import { TransactionHistory } from '@/components/TransactionHistory';
import { useWallet } from '@/hooks/useWallet';
import { Wallet } from 'lucide-react';

/**
 * Portfolio Page component.
 *
 * The portfolio overview page that summarizes the user's vault position, rewards,
 * balances, and recent activity in a clean, responsive interface.
 * If the user is not connected, it prompts them to connect their wallet.
 * Once connected, it displays the balance card and transaction history.
 */
export default function Portfolio() {
  const { isConnected, connect, isConnecting } = useWallet();

  if (!isConnected) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
          <div className="p-6 bg-blue-50 rounded-full text-protox-primary">
            <Wallet size={64} />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">Wallet Not Connected</h2>
            <p className="text-slate-600 max-w-md">
              Please connect your Stellar wallet to view your portfolio overview.
            </p>
          </div>
          <button
            onClick={connect}
            disabled={isConnecting}
            className="btn-primary px-8 py-3 text-lg"
          >
            {isConnecting ? 'Connecting...' : 'Connect Wallet'}
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Portfolio Overview</h1>
          <p className="text-slate-600">Track your vault positions, rewards, and activity.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <BalanceCard />
          </div>

          <div className="lg:col-span-1">
            <TransactionHistory />
          </div>
        </div>
      </div>
    </Layout>
  );
}
