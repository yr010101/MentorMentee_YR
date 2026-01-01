import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export auth models
export * from "./models/auth";

// Subjects/Categories
export const subjects = pgTable("subjects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  icon: text("icon").notNull(),
  color: text("color").notNull(),
  description: text("description"),
});

export type Subject = typeof subjects.$inferSelect;
export type InsertSubject = typeof subjects.$inferInsert;

// Mentor profiles
export const mentors = pgTable("mentors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  bio: text("bio"),
  headline: text("headline"),
  expertise: text("expertise").array(),
  languages: text("languages").array(),
  country: text("country"),
  timezone: text("timezone"),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }),
  isAvailable: boolean("is_available").default(true),
  isOnline: boolean("is_online").default(false),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  reviewCount: integer("review_count").default(0),
  sessionCount: integer("session_count").default(0),
  videoIntroUrl: text("video_intro_url"),
  credentials: text("credentials"),
  education: text("education"),
  experience: text("experience"),
});

export const insertMentorSchema = createInsertSchema(mentors).omit({ id: true });
export type Mentor = typeof mentors.$inferSelect;
export type InsertMentor = z.infer<typeof insertMentorSchema>;

// Mentor subjects (many-to-many)
export const mentorSubjects = pgTable("mentor_subjects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  mentorId: varchar("mentor_id").notNull(),
  subjectId: varchar("subject_id").notNull(),
});

// Student profiles
export const students = pgTable("students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(),
  grade: text("grade"),
  interests: text("interests").array(),
  learningGoals: text("learning_goals"),
  country: text("country"),
  timezone: text("timezone"),
});

export const insertStudentSchema = createInsertSchema(students).omit({ id: true });
export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;

// Sessions/Bookings
export const sessions = pgTable("sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  mentorId: varchar("mentor_id").notNull(),
  studentId: varchar("student_id").notNull(),
  subjectId: varchar("subject_id"),
  type: text("type").notNull(), // 'quick_question', 'coaching', 'mentorship'
  status: text("status").notNull().default("pending"), // 'pending', 'confirmed', 'completed', 'cancelled'
  scheduledAt: timestamp("scheduled_at"),
  duration: integer("duration").notNull(), // in minutes
  topic: text("topic"),
  notes: text("notes"),
  meetingUrl: text("meeting_url"),
});

export const insertSessionSchema = createInsertSchema(sessions).omit({ id: true });
export type Session = typeof sessions.$inferSelect;
export type InsertSession = z.infer<typeof insertSessionSchema>;

// Messages
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").notNull(),
  receiverId: varchar("receiver_id").notNull(),
  content: text("content").notNull(),
  isRead: boolean("is_read").default(false),
  sentAt: timestamp("sent_at").defaultNow(),
});

export const insertMessageSchema = createInsertSchema(messages).omit({ id: true, sentAt: true });
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

// Reviews
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  mentorId: varchar("mentor_id").notNull(),
  studentId: varchar("student_id").notNull(),
  sessionId: varchar("session_id"),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertReviewSchema = createInsertSchema(reviews).omit({ id: true, createdAt: true });
export type Review = typeof reviews.$inferSelect;
export type InsertReview = z.infer<typeof insertReviewSchema>;

// Saved mentors (favorites)
export const savedMentors = pgTable("saved_mentors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").notNull(),
  mentorId: varchar("mentor_id").notNull(),
  savedAt: timestamp("saved_at").defaultNow(),
});

// Relations
export const mentorRelations = relations(mentors, ({ many }) => ({
  subjects: many(mentorSubjects),
  sessions: many(sessions),
  reviews: many(reviews),
}));

export const studentRelations = relations(students, ({ many }) => ({
  sessions: many(sessions),
  savedMentors: many(savedMentors),
}));

export const sessionRelations = relations(sessions, ({ one }) => ({
  mentor: one(mentors, { fields: [sessions.mentorId], references: [mentors.id] }),
  student: one(students, { fields: [sessions.studentId], references: [students.id] }),
  subject: one(subjects, { fields: [sessions.subjectId], references: [subjects.id] }),
}));
