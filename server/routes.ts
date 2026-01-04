import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.stats.list.path, async (_req, res) => {
    const stats = await storage.getNetworkStats();
    res.json(stats);
  });

  app.get(api.stats.latest.path, async (_req, res) => {
    const latest = await storage.getLatestStats();
    if (!latest) {
      return res.status(404).json({ message: "No stats found" });
    }
    res.json(latest);
  });

  app.get(api.blocks.list.path, async (_req, res) => {
    const blocks = await storage.getRecentBlocks();
    res.json(blocks);
  });

  return httpServer;
}
