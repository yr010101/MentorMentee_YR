import {
  subjects, mentors, students, sessions, messages, reviews, savedMentors, mentorSubjects,
  type Subject, type Mentor, type Student, type Session, type Message, type Review,
  type InsertMentor, type InsertStudent, type InsertSession, type InsertMessage, type InsertReview,
} from "@shared/schema";
import { users, type User } from "@shared/models/auth";
import { db } from "./db";
import { eq, or, and, desc, ilike, gte, sql } from "drizzle-orm";
import { randomUUID } from "crypto";

export interface MentorFilters {
  subject?: string;
  language?: string;
  online?: boolean;
  minRating?: number;
  search?: string;
}

export interface IStorage {
  // Subjects
  getSubjects(): Promise<Subject[]>;
  
  // Mentors
  getMentors(filters?: MentorFilters): Promise<(Mentor & { user?: User })[]>;
  getFeaturedMentors(): Promise<(Mentor & { user?: User })[]>;
  getMentor(id: string): Promise<(Mentor & { user?: User }) | undefined>;
  createMentor(mentor: InsertMentor): Promise<Mentor>;
  
  // Students
  getStudentByUserId(userId: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  
  // Sessions
  getUserSessions(userId: string): Promise<Session[]>;
  createSession(session: InsertSession): Promise<Session>;
  
  // Messages
  getUserConversations(userId: string): Promise<any[]>;
  getConversationMessages(userId1: string, userId2: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  
  // Reviews
  getMentorReviews(mentorId: string): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Saved Mentors
  getSavedMentors(userId: string): Promise<(Mentor & { user?: User })[]>;
  saveMentor(userId: string, mentorId: string): Promise<void>;
  unsaveMentor(userId: string, mentorId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // Subjects
  async getSubjects(): Promise<Subject[]> {
    return await db.select().from(subjects);
  }

  // Mentors
  async getMentors(filters?: MentorFilters): Promise<(Mentor & { user?: User })[]> {
    let query = db.select({
      mentor: mentors,
      user: users,
    }).from(mentors)
      .leftJoin(users, eq(mentors.userId, users.id));

    const conditions = [];
    
    if (filters?.online) {
      conditions.push(eq(mentors.isOnline, true));
    }
    
    if (filters?.minRating) {
      conditions.push(gte(mentors.rating, filters.minRating.toString()));
    }

    if (filters?.search) {
      conditions.push(
        or(
          ilike(users.firstName, `%${filters.search}%`),
          ilike(users.lastName, `%${filters.search}%`),
          ilike(mentors.bio, `%${filters.search}%`),
          ilike(mentors.headline, `%${filters.search}%`)
        )
      );
    }

    const result = conditions.length > 0 
      ? await query.where(and(...conditions))
      : await query;

    return result.map(r => ({
      ...r.mentor,
      user: r.user || undefined,
    }));
  }

  async getFeaturedMentors(): Promise<(Mentor & { user?: User })[]> {
    const result = await db.select({
      mentor: mentors,
      user: users,
    }).from(mentors)
      .leftJoin(users, eq(mentors.userId, users.id))
      .where(eq(mentors.isAvailable, true))
      .orderBy(desc(mentors.rating))
      .limit(6);

    return result.map(r => ({
      ...r.mentor,
      user: r.user || undefined,
    }));
  }

  async getMentor(id: string): Promise<(Mentor & { user?: User }) | undefined> {
    const result = await db.select({
      mentor: mentors,
      user: users,
    }).from(mentors)
      .leftJoin(users, eq(mentors.userId, users.id))
      .where(eq(mentors.id, id))
      .limit(1);

    if (result.length === 0) return undefined;
    
    return {
      ...result[0].mentor,
      user: result[0].user || undefined,
    };
  }

  async createMentor(insertMentor: InsertMentor): Promise<Mentor> {
    const [mentor] = await db.insert(mentors).values(insertMentor).returning();
    return mentor;
  }

  // Students
  async getStudentByUserId(userId: string): Promise<Student | undefined> {
    const [student] = await db.select().from(students).where(eq(students.userId, userId));
    return student;
  }

  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const [student] = await db.insert(students).values(insertStudent).returning();
    return student;
  }

  // Sessions
  async getUserSessions(userId: string): Promise<Session[]> {
    return await db.select().from(sessions)
      .where(or(
        eq(sessions.studentId, userId),
        eq(sessions.mentorId, userId)
      ))
      .orderBy(desc(sessions.scheduledAt));
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const [session] = await db.insert(sessions).values(insertSession).returning();
    return session;
  }

  // Messages
  async getUserConversations(userId: string): Promise<any[]> {
    // Get distinct conversation partners
    const sentMessages = await db
      .selectDistinct({ partnerId: messages.receiverId })
      .from(messages)
      .where(eq(messages.senderId, userId));
    
    const receivedMessages = await db
      .selectDistinct({ partnerId: messages.senderId })
      .from(messages)
      .where(eq(messages.receiverId, userId));

    const partnerIds = new Set([
      ...sentMessages.map(m => m.partnerId),
      ...receivedMessages.map(m => m.partnerId)
    ]);

    // Get partner details and last messages
    const conversations = [];
    for (const partnerId of partnerIds) {
      const [partner] = await db.select().from(users).where(eq(users.id, partnerId));
      const [lastMessage] = await db.select().from(messages)
        .where(or(
          and(eq(messages.senderId, userId), eq(messages.receiverId, partnerId)),
          and(eq(messages.senderId, partnerId), eq(messages.receiverId, userId))
        ))
        .orderBy(desc(messages.sentAt))
        .limit(1);

      const unreadCount = await db.select({ count: sql<number>`count(*)` })
        .from(messages)
        .where(and(
          eq(messages.senderId, partnerId),
          eq(messages.receiverId, userId),
          eq(messages.isRead, false)
        ));

      if (partner && lastMessage) {
        conversations.push({
          partner,
          lastMessage,
          unreadCount: unreadCount[0]?.count || 0,
        });
      }
    }

    return conversations;
  }

  async getConversationMessages(userId1: string, userId2: string): Promise<Message[]> {
    return await db.select().from(messages)
      .where(or(
        and(eq(messages.senderId, userId1), eq(messages.receiverId, userId2)),
        and(eq(messages.senderId, userId2), eq(messages.receiverId, userId1))
      ))
      .orderBy(messages.sentAt);
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  // Reviews
  async getMentorReviews(mentorId: string): Promise<Review[]> {
    return await db.select().from(reviews)
      .where(eq(reviews.mentorId, mentorId))
      .orderBy(desc(reviews.createdAt));
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const [review] = await db.insert(reviews).values(insertReview).returning();
    
    // Update mentor rating
    const allReviews = await this.getMentorReviews(insertReview.mentorId);
    const avgRating = allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length;
    
    await db.update(mentors)
      .set({ 
        rating: avgRating.toFixed(2),
        reviewCount: allReviews.length 
      })
      .where(eq(mentors.id, insertReview.mentorId));

    return review;
  }

  // Saved Mentors
  async getSavedMentors(userId: string): Promise<(Mentor & { user?: User })[]> {
    // First get student ID from user ID
    const student = await this.getStudentByUserId(userId);
    if (!student) return [];

    const saved = await db.select({
      mentor: mentors,
      user: users,
    }).from(savedMentors)
      .innerJoin(mentors, eq(savedMentors.mentorId, mentors.id))
      .leftJoin(users, eq(mentors.userId, users.id))
      .where(eq(savedMentors.studentId, student.id));

    return saved.map(r => ({
      ...r.mentor,
      user: r.user || undefined,
    }));
  }

  async saveMentor(userId: string, mentorId: string): Promise<void> {
    // Get or create student
    let student = await this.getStudentByUserId(userId);
    if (!student) {
      student = await this.createStudent({ userId });
    }

    await db.insert(savedMentors).values({
      studentId: student.id,
      mentorId,
    }).onConflictDoNothing();
  }

  async unsaveMentor(userId: string, mentorId: string): Promise<void> {
    const student = await this.getStudentByUserId(userId);
    if (!student) return;

    await db.delete(savedMentors).where(
      and(
        eq(savedMentors.studentId, student.id),
        eq(savedMentors.mentorId, mentorId)
      )
    );
  }
}

export const storage = new DatabaseStorage();
