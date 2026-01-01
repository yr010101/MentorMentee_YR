import { db } from "./db";
import { subjects, mentors, users } from "@shared/schema";
import { sql } from "drizzle-orm";

const subjectsData = [
  { id: "math", name: "Mathematics", icon: "Calculator", color: "#3B82F6", description: "Algebra, Calculus, Statistics" },
  { id: "science", name: "Science", icon: "FlaskConical", color: "#10B981", description: "Physics, Chemistry, Biology" },
  { id: "languages", name: "Languages", icon: "Languages", color: "#8B5CF6", description: "English, Spanish, French, More" },
  { id: "arts", name: "Arts", icon: "Palette", color: "#F59E0B", description: "Drawing, Painting, Design" },
  { id: "music", name: "Music", icon: "Music", color: "#EC4899", description: "Piano, Guitar, Voice" },
  { id: "coding", name: "Coding", icon: "Code", color: "#06B6D4", description: "Python, JavaScript, Web Dev" },
  { id: "history", name: "History", icon: "Globe", color: "#F97316", description: "World History, Geography" },
  { id: "study-skills", name: "Study Skills", icon: "Brain", color: "#6366F1", description: "Time Management, Focus" },
];

const sampleUsers = [
  {
    id: "mentor-user-1",
    email: "sarah.chen@example.com",
    firstName: "Sarah",
    lastName: "Chen",
    profileImageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
  },
  {
    id: "mentor-user-2",
    email: "james.wilson@example.com",
    firstName: "James",
    lastName: "Wilson",
    profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
  },
  {
    id: "mentor-user-3",
    email: "marie.dubois@example.com",
    firstName: "Marie",
    lastName: "Dubois",
    profileImageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
  },
  {
    id: "mentor-user-4",
    email: "priya.sharma@example.com",
    firstName: "Priya",
    lastName: "Sharma",
    profileImageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
  },
  {
    id: "mentor-user-5",
    email: "hans.mueller@example.com",
    firstName: "Hans",
    lastName: "Mueller",
    profileImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
  },
  {
    id: "mentor-user-6",
    email: "wei.lin@example.com",
    firstName: "Wei",
    lastName: "Lin",
    profileImageUrl: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop",
  },
];

const sampleMentors = [
  {
    id: "mentor-1",
    userId: "mentor-user-1",
    bio: "Passionate educator with 10+ years of experience teaching calculus and statistics to high school students. I make complex concepts simple and fun!",
    headline: "Math Professor at Stanford",
    expertise: ["Calculus", "Statistics", "Algebra", "Geometry"],
    languages: ["English", "Spanish"],
    country: "United States",
    timezone: "America/Los_Angeles",
    hourlyRate: "45",
    isAvailable: true,
    isOnline: true,
    rating: "4.9",
    reviewCount: 127,
    sessionCount: 450,
    credentials: "PhD in Mathematics",
    education: "Stanford University",
    experience: "10+ years",
  },
  {
    id: "mentor-2",
    userId: "mentor-user-2",
    bio: "Physics enthusiast who loves breaking down complex theories into digestible concepts. From quantum mechanics to astrophysics!",
    headline: "NASA Research Scientist",
    expertise: ["Physics", "Astronomy", "Chemistry"],
    languages: ["English"],
    country: "United Kingdom",
    timezone: "Europe/London",
    hourlyRate: "55",
    isAvailable: true,
    isOnline: false,
    rating: "4.8",
    reviewCount: 89,
    sessionCount: 320,
    credentials: "PhD in Astrophysics",
    education: "MIT",
    experience: "8 years",
  },
  {
    id: "mentor-3",
    userId: "mentor-user-3",
    bio: "Bilingual language teacher specializing in conversational French and Spanish. Let's make language learning an adventure!",
    headline: "International Language Coach",
    expertise: ["French", "Spanish", "English"],
    languages: ["English", "French", "Spanish"],
    country: "Canada",
    timezone: "America/Toronto",
    hourlyRate: "35",
    isAvailable: true,
    isOnline: true,
    rating: "4.95",
    reviewCount: 203,
    sessionCount: 680,
    credentials: "TEFL Certified",
    education: "McGill University",
    experience: "12 years",
  },
  {
    id: "mentor-4",
    userId: "mentor-user-4",
    bio: "Creative coding instructor who makes programming fun and accessible for all ages. Learn Python, JavaScript, and web development!",
    headline: "Senior Software Engineer at Google",
    expertise: ["Python", "JavaScript", "Web Development", "Algorithms"],
    languages: ["English", "Hindi"],
    country: "India",
    timezone: "Asia/Kolkata",
    hourlyRate: "40",
    isAvailable: true,
    isOnline: true,
    rating: "4.85",
    reviewCount: 156,
    sessionCount: 520,
    credentials: "MS in Computer Science",
    education: "IIT Delhi",
    experience: "7 years",
  },
  {
    id: "mentor-5",
    userId: "mentor-user-5",
    bio: "Music teacher with conservatory training, specializing in piano and music theory. Perfect for beginners and advanced students alike.",
    headline: "Concert Pianist & Music Educator",
    expertise: ["Piano", "Music Theory", "Composition"],
    languages: ["English", "German"],
    country: "Germany",
    timezone: "Europe/Berlin",
    hourlyRate: "50",
    isAvailable: true,
    isOnline: false,
    rating: "4.92",
    reviewCount: 78,
    sessionCount: 290,
    credentials: "DMA in Piano Performance",
    education: "Berlin University of Arts",
    experience: "15 years",
  },
  {
    id: "mentor-6",
    userId: "mentor-user-6",
    bio: "Biology and chemistry expert passionate about making science approachable. Research background in biochemistry.",
    headline: "Biotech Researcher at Harvard",
    expertise: ["Biology", "Chemistry", "Biochemistry"],
    languages: ["English", "Mandarin"],
    country: "Singapore",
    timezone: "Asia/Singapore",
    hourlyRate: "48",
    isAvailable: true,
    isOnline: true,
    rating: "4.88",
    reviewCount: 112,
    sessionCount: 380,
    credentials: "PhD in Biochemistry",
    education: "Harvard University",
    experience: "9 years",
  },
];

export async function seed() {
  console.log("Seeding database...");

  // Insert subjects
  console.log("Inserting subjects...");
  for (const subject of subjectsData) {
    await db.insert(subjects).values(subject).onConflictDoNothing();
  }

  // Insert sample users for mentors
  console.log("Inserting mentor users...");
  for (const user of sampleUsers) {
    await db.insert(users).values(user).onConflictDoNothing();
  }

  // Insert mentors
  console.log("Inserting mentors...");
  for (const mentor of sampleMentors) {
    await db.insert(mentors).values(mentor).onConflictDoNothing();
  }

  console.log("Seeding complete!");
}

// Run if called directly
seed().catch(console.error).finally(() => process.exit());
