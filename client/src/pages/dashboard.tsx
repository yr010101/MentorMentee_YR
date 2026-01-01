import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { MentorCard } from "@/components/mentor-card";
import { useAuth } from "@/hooks/use-auth";
import {
  Search,
  MessageSquare,
  Calendar,
  ArrowRight,
  Clock,
  Star,
  BookOpen,
  Target,
  Trophy,
  Video,
} from "lucide-react";
import type { Mentor } from "@shared/schema";
import type { User } from "@shared/models/auth";

const upcomingSessions = [
  {
    id: "1",
    mentorName: "Dr. Sarah Chen",
    mentorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    subject: "Calculus",
    type: "Coaching",
    date: "Today",
    time: "3:00 PM",
    duration: 30,
  },
  {
    id: "2",
    mentorName: "Marie Dubois",
    mentorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    subject: "French",
    type: "Quick Question",
    date: "Tomorrow",
    time: "10:00 AM",
    duration: 15,
  },
];

const recentMentors: (Mentor & { user: User })[] = [
  {
    id: "1",
    userId: "u1",
    bio: "Passionate educator with 10+ years of experience teaching calculus.",
    headline: "Math Professor at Stanford",
    expertise: ["Calculus", "Statistics"],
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
    credentials: null,
    education: null,
    experience: null,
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
    id: "3",
    userId: "u3",
    bio: "Bilingual language teacher specializing in conversational French.",
    headline: "International Language Coach",
    expertise: ["French", "Spanish"],
    languages: ["English", "French"],
    country: "Canada",
    timezone: "America/Toronto",
    hourlyRate: "35",
    isAvailable: true,
    isOnline: false,
    rating: "4.95",
    reviewCount: 203,
    sessionCount: 680,
    videoIntroUrl: null,
    credentials: null,
    education: null,
    experience: null,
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

const learningGoals = [
  { id: "1", title: "Master Calculus", progress: 65, subject: "Mathematics" },
  { id: "2", title: "Learn Conversational French", progress: 40, subject: "Languages" },
  { id: "3", title: "Prepare for SAT", progress: 80, subject: "Test Prep" },
];

const stats = [
  { label: "Sessions Completed", value: 12, icon: Video },
  { label: "Hours Learned", value: 18, icon: Clock },
  { label: "Mentors Connected", value: 4, icon: Star },
  { label: "Goals Achieved", value: 2, icon: Trophy },
];

export default function Dashboard() {
  const { user } = useAuth();

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return (first + last).toUpperCase() || "U";
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" data-testid="text-dashboard-welcome">
              Welcome back, {user?.firstName || "Student"}!
            </h1>
            <p className="text-muted-foreground">
              Continue your learning journey today.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            <Link href="/browse">
              <Card className="hover-elevate active-elevate-2 cursor-pointer h-full">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center">
                    <Search className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Find a Mentor</h3>
                    <p className="text-sm text-muted-foreground">Browse our expert mentors</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/messages">
              <Card className="hover-elevate active-elevate-2 cursor-pointer h-full">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-md bg-green-500 flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Messages</h3>
                    <p className="text-sm text-muted-foreground">Chat with your mentors</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
            <Link href="/schedule">
              <Card className="hover-elevate active-elevate-2 cursor-pointer h-full">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-md bg-purple-500 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Schedule</h3>
                    <p className="text-sm text-muted-foreground">Manage your sessions</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Sessions */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <CardTitle>Upcoming Sessions</CardTitle>
                  <Link href="/schedule">
                    <Button variant="ghost" size="sm" className="gap-1" data-testid="button-view-schedule">
                      View All
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  {upcomingSessions.length > 0 ? (
                    <div className="space-y-4">
                      {upcomingSessions.map((session) => (
                        <div
                          key={session.id}
                          className="flex items-center gap-4 p-3 rounded-md bg-muted/50"
                          data-testid={`card-session-${session.id}`}
                        >
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={session.mentorImage} />
                            <AvatarFallback>{session.mentorName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium truncate">{session.mentorName}</h4>
                              <Badge variant="secondary" className="shrink-0">
                                {session.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {session.subject} - {session.duration} min
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-medium">{session.date}</p>
                            <p className="text-sm text-muted-foreground">{session.time}</p>
                          </div>
                          <Button size="sm" data-testid={`button-join-${session.id}`}>
                            Join
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No upcoming sessions</p>
                      <Link href="/browse">
                        <Button variant="link" className="mt-2">
                          Book a session with a mentor
                        </Button>
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Recent Mentors */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <CardTitle>Your Mentors</CardTitle>
                  <Link href="/browse">
                    <Button variant="ghost" size="sm" className="gap-1" data-testid="button-find-more">
                      Find More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {recentMentors.map((mentor) => (
                      <MentorCard key={mentor.id} mentor={mentor} compact />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Learning Goals */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <CardTitle className="text-lg">Learning Goals</CardTitle>
                  <Button variant="ghost" size="icon" data-testid="button-add-goal">
                    <Target className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {learningGoals.map((goal) => (
                    <div key={goal.id} className="space-y-2" data-testid={`goal-${goal.id}`}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm">{goal.title}</p>
                          <p className="text-xs text-muted-foreground">{goal.subject}</p>
                        </div>
                        <span className="text-sm font-medium">{goal.progress}%</span>
                      </div>
                      <Progress value={goal.progress} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Study Tips Card */}
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="font-semibold">Study Tip</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Practice active recall by testing yourself on material rather than just re-reading.
                    This boosts long-term retention significantly!
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
