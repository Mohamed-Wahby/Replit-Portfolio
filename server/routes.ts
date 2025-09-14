import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactMessageSchema } from "@shared/schema";
import { sendEmail } from "./sendgrid";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission endpoint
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

      // Store contact message
      const savedMessage = await storage.createContactMessage(contactData);

      // Send email notification
      const emailSent = await sendEmail({
        to: "m.wahby26@gmail.com", // Your email address
        from: "no-reply@portfolio.com", // Sender email (must be verified with SendGrid)
        subject: `Portfolio Contact: ${contactData.subject || "New Message"}`,
        text: `
New contact form submission:

Name: ${contactData.name}
Email: ${contactData.email}
Subject: ${contactData.subject || "No subject"}

Message:
${contactData.message}
        `,
        html: `
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> ${contactData.name}</p>
<p><strong>Email:</strong> ${contactData.email}</p>
<p><strong>Subject:</strong> ${contactData.subject || "No subject"}</p>
<p><strong>Message:</strong></p>
<p>${contactData.message.replace(/\n/g, '<br>')}</p>
        `,
      });

      if (!emailSent) {
        console.error("Failed to send email notification");
        // Still return success to user since message was stored
      }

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
