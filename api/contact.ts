import type { VercelRequest, VercelResponse } from '@vercel/node';
import { insertContactMessageSchema } from "../shared/schema";

// Simple in-memory storage for demo - in production, use a database
const contactMessages: any[] = [];

export default async function handler(
  request: VercelRequest,
  response: VercelResponse,
) {
  // Set CORS headers
  response.setHeader('Access-Control-Allow-Credentials', 'true');
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  response.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle preflight requests
  if (request.method === 'OPTIONS') {
    response.status(200).end();
    return;
  }

  if (request.method !== 'POST') {
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    // Validate request body
    const validationResult = insertContactMessageSchema.safeParse(request.body);
    
    if (!validationResult.success) {
      return response.status(400).json({
        error: "Validation failed",
        details: validationResult.error.errors,
      });
    }

    const contactData = validationResult.data;

    // Store contact message (simplified for demo)
    const savedMessage = {
      id: Date.now().toString(),
      ...contactData,
      createdAt: new Date().toISOString(),
    };
    
    contactMessages.push(savedMessage);

    response.json({
      success: true,
      message: "Message sent successfully",
      id: savedMessage.id,
    });
  } catch (error) {
    console.error("Contact form error:", error);
    response.status(500).json({
      error: "Internal server error",
      message: "Failed to process contact form submission",
    });
  }
}