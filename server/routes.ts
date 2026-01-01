import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, registerAuthRoutes, isAuthenticated } from "./replit_integrations/auth";
import { insertMentorSchema, insertSessionSchema, insertMessageSchema, insertReviewSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup authentication (must be before other routes)
  await setupAuth(app);
  registerAuthRoutes(app);

  // Get all subjects
  app.get("/api/subjects", async (_req, res) => {
    try {
      const subjects = await storage.getSubjects();
      res.json(subjects);
    } catch (error) {
      console.error("Error fetching subjects:", error);
      res.status(500).json({ message: "Failed to fetch subjects" });
    }
  });

  // Get all mentors (with optional filters)
  app.get("/api/mentors", async (req, res) => {
    try {
      const { subject, language, online, minRating, q } = req.query;
      const mentors = await storage.getMentors({
        subject: subject as string,
        language: language as string,
        online: online === "true",
        minRating: minRating ? parseFloat(minRating as string) : undefined,
        search: q as string,
      });
      res.json(mentors);
    } catch (error) {
      console.error("Error fetching mentors:", error);
      res.status(500).json({ message: "Failed to fetch mentors" });
    }
  });

  // Get featured mentors
  app.get("/api/mentors/featured", async (_req, res) => {
    try {
      const mentors = await storage.getFeaturedMentors();
      res.json(mentors);
    } catch (error) {
      console.error("Error fetching featured mentors:", error);
      res.status(500).json({ message: "Failed to fetch featured mentors" });
    }
  });

  // Get mentor by ID
  app.get("/api/mentors/:id", async (req, res) => {
    try {
      const mentor = await storage.getMentor(req.params.id);
      if (!mentor) {
        return res.status(404).json({ message: "Mentor not found" });
      }
      res.json(mentor);
    } catch (error) {
      console.error("Error fetching mentor:", error);
      res.status(500).json({ message: "Failed to fetch mentor" });
    }
  });

  // Get mentor reviews
  app.get("/api/mentors/:id/reviews", async (req, res) => {
    try {
      const reviews = await storage.getMentorReviews(req.params.id);
      res.json(reviews);
    } catch (error) {
      console.error("Error fetching reviews:", error);
      res.status(500).json({ message: "Failed to fetch reviews" });
    }
  });

  // Protected routes - require authentication

  // Get current user's sessions
  app.get("/api/sessions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const sessions = await storage.getUserSessions(userId);
      res.json(sessions);
    } catch (error) {
      console.error("Error fetching sessions:", error);
      res.status(500).json({ message: "Failed to fetch sessions" });
    }
  });

  // Create a session booking
  app.post("/api/sessions", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const result = insertSessionSchema.safeParse({ ...req.body, studentId: userId });
      if (!result.success) {
        return res.status(400).json({ message: "Invalid session data", errors: result.error.errors });
      }
      const session = await storage.createSession(result.data);
      res.status(201).json(session);
    } catch (error) {
      console.error("Error creating session:", error);
      res.status(500).json({ message: "Failed to create session" });
    }
  });

  // Get user's messages/conversations
  app.get("/api/messages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getUserConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Get messages with specific user
  app.get("/api/messages/:userId", isAuthenticated, async (req: any, res) => {
    try {
      const currentUserId = req.user.claims.sub;
      const otherUserId = req.params.userId;
      const messages = await storage.getConversationMessages(currentUserId, otherUserId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching conversation:", error);
      res.status(500).json({ message: "Failed to fetch conversation" });
    }
  });

  // Send a message
  app.post("/api/messages", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const result = insertMessageSchema.safeParse({ ...req.body, senderId: userId });
      if (!result.success) {
        return res.status(400).json({ message: "Invalid message data", errors: result.error.errors });
      }
      const message = await storage.createMessage(result.data);
      res.status(201).json(message);
    } catch (error) {
      console.error("Error sending message:", error);
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // Create a review
  app.post("/api/reviews", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const result = insertReviewSchema.safeParse({ ...req.body, studentId: userId });
      if (!result.success) {
        return res.status(400).json({ message: "Invalid review data", errors: result.error.errors });
      }
      const review = await storage.createReview(result.data);
      res.status(201).json(review);
    } catch (error) {
      console.error("Error creating review:", error);
      res.status(500).json({ message: "Failed to create review" });
    }
  });

  // Get/update user profile (student)
  app.get("/api/profile/student", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const student = await storage.getStudentByUserId(userId);
      res.json(student);
    } catch (error) {
      console.error("Error fetching student profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  // Get saved mentors
  app.get("/api/saved-mentors", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const savedMentors = await storage.getSavedMentors(userId);
      res.json(savedMentors);
    } catch (error) {
      console.error("Error fetching saved mentors:", error);
      res.status(500).json({ message: "Failed to fetch saved mentors" });
    }
  });

  // Save/unsave a mentor
  app.post("/api/saved-mentors/:mentorId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const mentorId = req.params.mentorId;
      await storage.saveMentor(userId, mentorId);
      res.status(201).json({ message: "Mentor saved" });
    } catch (error) {
      console.error("Error saving mentor:", error);
      res.status(500).json({ message: "Failed to save mentor" });
    }
  });

  app.delete("/api/saved-mentors/:mentorId", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const mentorId = req.params.mentorId;
      await storage.unsaveMentor(userId, mentorId);
      res.json({ message: "Mentor removed from saved" });
    } catch (error) {
      console.error("Error removing saved mentor:", error);
      res.status(500).json({ message: "Failed to remove saved mentor" });
    }
  });

  // Check if mentor is saved
  app.get("/api/saved-mentors/:mentorId/check", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const mentorId = req.params.mentorId;
      const isSaved = await storage.isMentorSaved(userId, mentorId);
      res.json({ saved: isSaved });
    } catch (error) {
      console.error("Error checking saved mentor:", error);
      res.status(500).json({ message: "Failed to check saved mentor" });
    }
  });

  // Update session status
  app.patch("/api/sessions/:id/status", isAuthenticated, async (req: any, res) => {
    try {
      const { status } = req.body;
      if (!status || !["pending", "confirmed", "completed", "cancelled"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      const session = await storage.updateSessionStatus(req.params.id, status);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      res.json(session);
    } catch (error) {
      console.error("Error updating session:", error);
      res.status(500).json({ message: "Failed to update session" });
    }
  });

  // Mark messages as read
  app.post("/api/messages/:senderId/read", isAuthenticated, async (req: any, res) => {
    try {
      const currentUserId = req.user.claims.sub;
      const senderId = req.params.senderId;
      await storage.markMessagesAsRead(senderId, currentUserId);
      res.json({ message: "Messages marked as read" });
    } catch (error) {
      console.error("Error marking messages as read:", error);
      res.status(500).json({ message: "Failed to mark messages as read" });
    }
  });

  // Get user profile info
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(req.params.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Get mentor profile by user ID
  app.get("/api/profile/mentor", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const mentor = await storage.getMentorByUserId(userId);
      res.json(mentor);
    } catch (error) {
      console.error("Error fetching mentor profile:", error);
      res.status(500).json({ message: "Failed to fetch mentor profile" });
    }
  });

  return httpServer;
}
