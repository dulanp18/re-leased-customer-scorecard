import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Save assessment results with email capture
  app.post("/api/assessment-results", async (req, res) => {
    try {
      const { email, companyName, answers, sectionScores, overallScore, performanceTier } = req.body;
      
      if (!email || !companyName) {
        return res.status(400).json({ 
          error: "Email and company name are required" 
        });
      }

      const result = await storage.saveAssessmentResult({
        email,
        companyName,
        answers,
        sectionScores,
        overallScore,
        performanceTier
      });
      
      res.json({ 
        success: true, 
        message: "Assessment results saved successfully",
        id: result.id
      });
    } catch (error) {
      res.status(500).json({ 
        error: "Failed to save assessment results",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
