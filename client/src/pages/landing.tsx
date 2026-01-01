import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MentorCard } from "@/components/mentor-card";
import { SubjectCard } from "@/components/subject-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  Search,
  Users,
  MessageSquare,
  Calendar,
  ArrowRight,
  CheckCircle,
  Globe,
  Clock,
  Shield,
} from "lucide-react";
import { useState } from "react";
import type { Mentor, Subject } from "@shared/schema";
import type { User } from "@shared/models/auth";

const featuredMentors: (Mentor & { user: User })[] = [
  {
    id: "1",
    userId: "u1",
    bio: "Passionate educator with 10+ years of experience teaching calculus and statistics to high school students. I make complex concepts simple and fun!",
    headline: "Math Professor at Stanford",
    expertise: ["Calculus", "Statistics", "Algebra"],
    languages: ["English", "Spanish"],
    country: "United States",
    timezone: "America/Los_Angeles",
    hourlyRate: "45",
    isAvailable: true,
    isOnline: true,
    rating: "4.9",
    reviewCount: 127,
    sessionCount: 450,
    videoIntroUrl: null,
    credentials: "PhD in Mathematics",
    education: "Stanford University",
    experience: "10+ years",
    user: {
      id: "u1",
      email: "sarah@example.com",
      firstName: "Sarah",
      lastName: "Chen",
      profileImageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  {
    id: "2",
    userId: "u2",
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
    videoIntroUrl: null,
    credentials: "PhD in Astrophysics",
    education: "MIT",
    experience: "8 years",
    user: {
      id: "u2",
      email: "james@example.com",
      firstName: "James",
      lastName: "Wilson",
      profileImageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  {
    id: "3",
    userId: "u3",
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
    videoIntroUrl: null,
    credentials: "TEFL Certified",
    education: "McGill University",
    experience: "12 years",
    user: {
      id: "u3",
      email: "marie@example.com",
      firstName: "Marie",
      lastName: "Dubois",
      profileImageUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
];

const subjects: Subject[] = [
  { id: "math", name: "Mathematics", icon: "Calculator", color: "#3B82F6", description: "Algebra, Calculus, Statistics" },
  { id: "science", name: "Science", icon: "FlaskConical", color: "#10B981", description: "Physics, Chemistry, Biology" },
  { id: "languages", name: "Languages", icon: "Languages", color: "#8B5CF6", description: "English, Spanish, French, More" },
  { id: "arts", name: "Arts", icon: "Palette", color: "#F59E0B", description: "Drawing, Painting, Design" },
  { id: "music", name: "Music", icon: "Music", color: "#EC4899", description: "Piano, Guitar, Voice" },
  { id: "coding", name: "Coding", icon: "Code", color: "#06B6D4", description: "Python, JavaScript, Web Dev" },
  { id: "history", name: "History", icon: "Globe", color: "#F97316", description: "World History, Geography" },
  { id: "study-skills", name: "Study Skills", icon: "Brain", color: "#6366F1", description: "Time Management, Focus" },
];

const testimonials = [
  {
    name: "Emily Rodriguez",
    role: "8th Grade Student",
    quote: "My mentor helped me go from struggling with algebra to getting an A on my final! The quick question feature is amazing for homework help.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
  },
  {
    name: "David Park",
    role: "10th Grade Student",
    quote: "Finding a mentor who speaks Korean and English made learning physics so much easier. Now I actually look forward to science class!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    name: "Sarah Miller",
    role: "Parent",
    quote: "As a parent, I love how safe and easy this platform is. My daughter's confidence in math has grown tremendously thanks to her mentor.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
  },
];

const stats = [
  { value: "10,000+", label: "Mentors" },
  { value: "50+", label: "Countries" },
  { value: "100,000+", label: "Sessions" },
  { value: "4.9", label: "Avg Rating" },
];

export default function Landing() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/browse?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="secondary" className="mb-6">
              Trusted by students in 50+ countries
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6" data-testid="text-hero-title">
              Learn from{" "}
              <span className="text-primary">amazing mentors</span>{" "}
              around the world
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-hero-subtitle">
              Connect with expert mentors for quick questions, coaching, and long-term mentorship. 
              Get personalized help in any subject, anytime.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-xl mx-auto mb-8">
              <div className="relative flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="What do you want to learn about?"
                    className="pl-12 h-12 text-base"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    data-testid="input-hero-search"
                  />
                </div>
                <Button type="submit" size="lg" className="h-12 px-8" data-testid="button-hero-search">
                  Search
                </Button>
              </div>
            </form>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <span className="font-semibold text-foreground">{stat.value}</span>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-how-it-works-title">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get started in just three simple steps and connect with your perfect mentor today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: 1,
                icon: Search,
                title: "Find Your Mentor",
                description: "Browse mentors by subject, availability, or search for specific topics. Filter by language, timezone, and ratings.",
              },
              {
                step: 2,
                icon: MessageSquare,
                title: "Connect & Learn",
                description: "Send a quick question, schedule a coaching session, or start a long-term mentorship journey.",
              },
              {
                step: 3,
                icon: Calendar,
                title: "Achieve Your Goals",
                description: "Track your progress, earn achievements, and watch your confidence grow with personalized support.",
              },
            ].map((item) => (
              <Card key={item.step} className="relative overflow-visible" data-testid={`card-step-${item.step}`}>
                <CardContent className="p-6 text-center">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {item.step}
                  </div>
                  <div className="w-14 h-14 rounded-md bg-primary/10 flex items-center justify-center mx-auto mt-4 mb-4">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Mentors Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2" data-testid="text-featured-mentors-title">
                Featured Mentors
              </h2>
              <p className="text-muted-foreground">
                Meet some of our top-rated mentors ready to help you succeed.
              </p>
            </div>
            <Link href="/browse">
              <Button variant="outline" className="gap-2" data-testid="button-view-all-mentors">
                View All Mentors
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </div>
      </section>

      {/* Subject Categories Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-categories-title">
              Explore Subjects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find mentors across a wide range of subjects. Whatever you want to learn, we've got you covered.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-why-choose-title">
              Why Students Love Us
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We're committed to making quality mentorship accessible to every student.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              {
                icon: Globe,
                title: "Global Network",
                description: "Connect with mentors from 50+ countries, any timezone.",
              },
              {
                icon: Clock,
                title: "24/7 Availability",
                description: "Find mentors online whenever you need help.",
              },
              {
                icon: Shield,
                title: "Safe & Secure",
                description: "Verified mentors and secure video sessions.",
              },
              {
                icon: Users,
                title: "Personalized Learning",
                description: "1-on-1 attention tailored to your needs.",
              },
            ].map((feature) => (
              <Card key={feature.title} data-testid={`card-feature-${feature.title.toLowerCase().replace(/\s/g, "-")}`}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-testimonials-title">
              What Our Students Say
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join thousands of students who have transformed their learning journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto overflow-hidden">
            <CardContent className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-title">
                Ready to Start Learning?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Join thousands of students worldwide. Find your perfect mentor and start achieving your learning goals today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild data-testid="button-cta-get-started">
                  <a href="/api/login">Get Started Free</a>
                </Button>
                <Link href="/browse">
                  <Button size="lg" variant="outline" data-testid="button-cta-browse">
                    Browse Mentors
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Free to get started
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  Cancel anytime
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
}
