import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { ObjectStorageService } from "./replit_integrations/object_storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  const objectStorageService = new ObjectStorageService();
  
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

  app.get("/storage/:filename", async (req, res) => {
    try {
      const filename = req.params.filename;
      const file = await objectStorageService.searchPublicObject(filename);
      
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      
      await objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error serving file from storage:", error);
      res.status(500).json({ error: "Failed to serve file" });
    }
  });

  return httpServer;
}
