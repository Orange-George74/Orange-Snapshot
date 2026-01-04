import { pgTable, text, serial, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const networkStats = pgTable("network_stats", {
  id: serial("id").primaryKey(),
  date: timestamp("date").notNull(),
  transactions: integer("transactions").notNull(),
  activeWallets: integer("active_wallets").notNull(),
  tvl: decimal("tvl").notNull(),
  orngPrice: decimal("orng_price").notNull(),
});

export const recentBlocks = pgTable("recent_blocks", {
  id: serial("id").primaryKey(),
  blockHeight: integer("block_height").notNull(),
  hash: text("hash").notNull(),
  timestamp: timestamp("timestamp").notNull(),
  transactions: integer("transactions").notNull(),
  validator: text("validator").notNull(),
});

export const insertNetworkStatSchema = createInsertSchema(networkStats).omit({ id: true });
export const insertRecentBlockSchema = createInsertSchema(recentBlocks).omit({ id: true });

export type NetworkStat = typeof networkStats.$inferSelect;
export type InsertNetworkStat = z.infer<typeof insertNetworkStatSchema>;

export type RecentBlock = typeof recentBlocks.$inferSelect;
export type InsertRecentBlock = z.infer<typeof insertRecentBlockSchema>;
