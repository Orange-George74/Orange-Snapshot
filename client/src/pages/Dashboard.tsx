import { motion } from "framer-motion";
import { 
  Activity, 
  BarChart3, 
  CircleDollarSign, 
  Layers, 
  Wallet2 
} from "lucide-react";
import { Header } from "@/components/Header";
import { StatCard } from "@/components/StatCard";
import { TransactionsChart, TvlChart } from "@/components/Charts";
import { RecentBlocksList } from "@/components/RecentBlocksList";
import { useLatestStats, useNetworkStats, useRecentBlocks } from "@/hooks/use-network-data";

export default function Dashboard() {
  const { data: latest, isLoading: isLatestLoading } = useLatestStats();
  const { data: history, isLoading: isHistoryLoading } = useNetworkStats();
  const { data: blocks, isLoading: isBlocksLoading, refetch: refetchBlocks } = useRecentBlocks();

  // Container animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950">
      <Header />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        <motion.div 
          initial="hidden"
          animate="show"
          variants={container}
        >
          {/* Header Section */}
          <motion.div variants={item} className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Network Overview
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Real-time analytics and performance metrics for the Orange Web3 ecosystem.
            </p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              title="ORNG Price"
              value={`$${Number(latest?.orngPrice || 0).toFixed(4)}`}
              change={{ value: -3.22, label: "24h change" }}
              icon={<CircleDollarSign className="h-4 w-4" />}
              loading={isLatestLoading}
            />
            <StatCard
              title="Active Wallets"
              value={latest?.activeWallets.toLocaleString() || "0"}
              change={{ value: 12.5, label: "new today" }}
              icon={<Wallet2 className="h-4 w-4" />}
              loading={isLatestLoading}
            />
            <StatCard
              title="Daily Transactions"
              value={((latest?.transactions || 0) / 1000).toFixed(1) + "k"}
              change={{ value: 5.4, label: "vs yesterday" }}
              icon={<Activity className="h-4 w-4" />}
              loading={isLatestLoading}
            />
            <StatCard
              title="Total Value Locked"
              value={`$${(Number(latest?.tvl || 0) / 1000).toFixed(0)}k`}
              change={{ value: 2.1, label: "growth" }}
              icon={<BarChart3 className="h-4 w-4" />}
              loading={isLatestLoading}
            />
          </motion.div>

          {/* Charts Section */}
          <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <TransactionsChart 
              data={history || []} 
              className="border-border/50 shadow-sm"
            />
            <TvlChart 
              data={history || []} 
              className="border-border/50 shadow-sm"
            />
          </motion.div>

          {/* Recent Blocks Section */}
          <motion.div variants={item}>
            <RecentBlocksList 
              blocks={blocks || []} 
              isLoading={isBlocksLoading} 
              onRefresh={refetchBlocks}
              className="border-border/50 shadow-sm"
            />
          </motion.div>
        </motion.div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t py-8 bg-background">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Citrus className="h-4 w-4 opacity-50" />
            <span className="font-display font-semibold">Orange Web3 Network</span>
          </div>
          <p>© 2024 Orange Protocol. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// Helper component for footer logo
import { Citrus } from "lucide-react";
