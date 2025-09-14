import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint (for storage only - EmailJS handles email sending)
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validationResult = insertContactMessageSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({
          error: "Validation failed",
          details: validationResult.error.errors,
        });
      }

      const contactData = validationResult.data;

      // Store contact message for record keeping
      const savedMessage = await storage.createContactMessage(contactData);

      res.json({
        success: true,
        message: "Message sent successfully",
        id: savedMessage.id,
      });
    } catch (error) {
      console.error("Contact form error:", error);
      res.status(500).json({
        error: "Internal server error",
        message: "Failed to process contact form submission",
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
