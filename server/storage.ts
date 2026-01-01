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
  getMentorByUserId(userId: string): Promise<(Mentor & { user?: User }) | undefined>;
  createMentor(mentor: InsertMentor): Promise<Mentor>;
  
  // Students
  getStudentByUserId(userId: string): Promise<Student | undefined>;
  createStudent(student: InsertStudent): Promise<Student>;
  
  // Sessions
  getSession(id: string): Promise<Session | undefined>;
  getUserSessions(userId: string): Promise<(Session & { mentor?: Mentor & { user?: User }, student?: Student & { user?: User } })[]>;
  getMentorSessions(mentorId: string): Promise<Session[]>;
  createSession(session: InsertSession): Promise<Session>;
  updateSessionStatus(id: string, status: string): Promise<Session | undefined>;
  
  // Messages
  getUserConversations(userId: string): Promise<any[]>;
  getConversationMessages(userId1: string, userId2: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessagesAsRead(senderId: string, receiverId: string): Promise<void>;
  
  // Reviews
  getMentorReviews(mentorId: string): Promise<(Review & { student?: Student & { user?: User } })[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Saved Mentors
  getSavedMentors(userId: string): Promise<(Mentor & { user?: User })[]>;
  saveMentor(userId: string, mentorId: string): Promise<void>;
  unsaveMentor(userId: string, mentorId: string): Promise<void>;
  isMentorSaved(userId: string, mentorId: string): Promise<boolean>;
  
  // Users
  getUser(id: string): Promise<User | undefined>;
}

export class DatabaseStorage implements IStorage {
  // Subjects
  async getSubjects(): Promise<Subject[]> {
    return await db.select().from(subjects);
  }

  // Mentors
  async getMentors(filters?: MentorFilters): Promise<(Mentor & { user?: User })[]> {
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
    
    // Subject filtering - check mentorSubjects join table
    if (filters?.subject) {
      const mentorsWithSubject = await db
        .select({ mentorId: mentorSubjects.mentorId })
        .from(mentorSubjects)
        .where(eq(mentorSubjects.subjectId, filters.subject));
      
      const mentorIds = mentorsWithSubject.map(m => m.mentorId);
      if (mentorIds.length > 0) {
        conditions.push(sql`${mentors.id} = ANY(ARRAY[${sql.raw(mentorIds.map(id => `'${id}'`).join(','))}]::text[])`);
      } else {
        // No mentors have this subject, return empty
        return [];
      }
    }
    
    // Language filtering - check languages array column
    if (filters?.language) {
      conditions.push(sql`${filters.language} = ANY(${mentors.languages})`);
    }

    const query = db.select({
      mentor: mentors,
      user: users,
    }).from(mentors)
      .leftJoin(users, eq(mentors.userId, users.id));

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

  async getMentorByUserId(userId: string): Promise<(Mentor & { user?: User }) | undefined> {
    const result = await db.select({
      mentor: mentors,
      user: users,
    }).from(mentors)
      .leftJoin(users, eq(mentors.userId, users.id))
      .where(eq(mentors.userId, userId))
      .limit(1);

    if (result.length === 0) return undefined;
    
    return {
      ...result[0].mentor,
      user: result[0].user || undefined,
    };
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
  async getSession(id: string): Promise<Session | undefined> {
    const [session] = await db.select().from(sessions).where(eq(sessions.id, id));
    return session;
  }

  async getUserSessions(userId: string): Promise<(Session & { mentor?: Mentor & { user?: User }, student?: Student & { user?: User } })[]> {
    const userSessions = await db.select().from(sessions)
      .where(or(
        eq(sessions.studentId, userId),
        eq(sessions.mentorId, userId)
      ))
      .orderBy(desc(sessions.scheduledAt));
    
    // Enrich with mentor and student data
    const enrichedSessions = [];
    for (const session of userSessions) {
      const mentor = await this.getMentor(session.mentorId);
      const [studentRecord] = await db.select().from(students).where(eq(students.id, session.studentId));
      let studentWithUser: Student & { user?: User } | undefined;
      if (studentRecord) {
        const [studentUser] = await db.select().from(users).where(eq(users.id, studentRecord.userId));
        studentWithUser = { ...studentRecord, user: studentUser || undefined };
      }
      enrichedSessions.push({
        ...session,
        mentor: mentor || undefined,
        student: studentWithUser,
      });
    }
    return enrichedSessions;
  }

  async getMentorSessions(mentorId: string): Promise<Session[]> {
    return await db.select().from(sessions)
      .where(eq(sessions.mentorId, mentorId))
      .orderBy(desc(sessions.scheduledAt));
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const [session] = await db.insert(sessions).values(insertSession).returning();
    return session;
  }

  async updateSessionStatus(id: string, status: string): Promise<Session | undefined> {
    const [session] = await db.update(sessions)
      .set({ status })
      .where(eq(sessions.id, id))
      .returning();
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

  async markMessagesAsRead(senderId: string, receiverId: string): Promise<void> {
    await db.update(messages)
      .set({ isRead: true })
      .where(and(
        eq(messages.senderId, senderId),
        eq(messages.receiverId, receiverId),
        eq(messages.isRead, false)
      ));
  }

  // Reviews
  async getMentorReviews(mentorId: string): Promise<(Review & { student?: Student & { user?: User } })[]> {
    const reviewList = await db.select().from(reviews)
      .where(eq(reviews.mentorId, mentorId))
      .orderBy(desc(reviews.createdAt));
    
    // Enrich with student data
    const enrichedReviews = [];
    for (const review of reviewList) {
      const [studentRecord] = await db.select().from(students).where(eq(students.id, review.studentId));
      let studentWithUser: Student & { user?: User } | undefined;
      if (studentRecord) {
        const [studentUser] = await db.select().from(users).where(eq(users.id, studentRecord.userId));
        studentWithUser = { ...studentRecord, user: studentUser || undefined };
      }
      enrichedReviews.push({
        ...review,
        student: studentWithUser,
      });
    }
    return enrichedReviews;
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

  async isMentorSaved(userId: string, mentorId: string): Promise<boolean> {
    const student = await this.getStudentByUserId(userId);
    if (!student) return false;

    const [saved] = await db.select().from(savedMentors)
      .where(and(
        eq(savedMentors.studentId, student.id),
        eq(savedMentors.mentorId, mentorId)
      ));
    return !!saved;
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }
}

export const storage = new DatabaseStorage();
