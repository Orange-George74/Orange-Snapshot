import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type NetworkStat, type RecentBlock } from "@shared/schema";

export function useNetworkStats() {
  return useQuery({
    queryKey: [api.stats.list.path],
    queryFn: async () => {
      const res = await fetch(api.stats.list.path);
      if (!res.ok) throw new Error("Failed to fetch network stats");
      // Parsing logic would go here if schema validation was strictly enforced client-side
      // For now we trust the backend types via our shared schema
      return await res.json() as NetworkStat[];
    },
    refetchInterval: 30000, // Refresh every 30s
  });
}

export function useLatestStats() {
  return useQuery({
    queryKey: [api.stats.latest.path],
    queryFn: async () => {
      const res = await fetch(api.stats.latest.path);
      if (!res.ok) throw new Error("Failed to fetch latest stats");
      return await res.json() as NetworkStat;
    },
    refetchInterval: 10000, // Refresh every 10s for dashboard counters
  });
}

export function useRecentBlocks() {
  return useQuery({
    queryKey: [api.blocks.list.path],
    queryFn: async () => {
      const res = await fetch(api.blocks.list.path);
      if (!res.ok) throw new Error("Failed to fetch recent blocks");
      return await res.json() as RecentBlock[];
    },
    refetchInterval: 5000, // Blocks come in fast, refresh often
  });
}
