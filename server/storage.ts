import { networkStats, recentBlocks, type NetworkStat, type InsertNetworkStat, type RecentBlock, type InsertRecentBlock } from "@shared/schema";

export interface IStorage {
  getNetworkStats(): Promise<NetworkStat[]>;
  getLatestStats(): Promise<NetworkStat | undefined>;
  getRecentBlocks(): Promise<RecentBlock[]>;
}

export class MemStorage implements IStorage {
  private stats: NetworkStat[] = [];
  private blocks: RecentBlock[] = [];
  private idCounterStats = 1;
  private idCounterBlocks = 1;

  constructor() {
    this.seedMockData();
  }

  private seedMockData() {
    // Generate 7 days of stats
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      this.stats.push({
        id: this.idCounterStats++,
        date: date,
        transactions: 1200000 + Math.floor(Math.random() * 200000), // ~1.2M - 1.4M
        activeWallets: 54000 + Math.floor(Math.random() * 5000),    // ~54k - 59k
        tvl: (450000 + Math.floor(Math.random() * 20000)).toString(), // ~450k
        orngPrice: (0.0230 + (Math.random() * 0.002 - 0.001)).toString(), // ~0.023
      });
    }

    // Generate recent blocks
    let currentHeight = 12345678;
    for (let i = 0; i < 10; i++) {
      this.blocks.push({
        id: this.idCounterBlocks++,
        blockHeight: currentHeight--,
        hash: "0x" + Math.random().toString(16).substr(2, 64),
        timestamp: new Date(Date.now() - i * 2000), // Every 2 seconds
        transactions: Math.floor(Math.random() * 50) + 10,
        validator: "Validator " + (Math.floor(Math.random() * 20) + 1),
      });
    }
  }

  async getNetworkStats(): Promise<NetworkStat[]> {
    return this.stats;
  }

  async getLatestStats(): Promise<NetworkStat | undefined> {
    return this.stats[this.stats.length - 1];
  }

  async getRecentBlocks(): Promise<RecentBlock[]> {
    return this.blocks;
  }
}

export const storage = new MemStorage();
