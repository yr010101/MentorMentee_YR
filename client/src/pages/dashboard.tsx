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
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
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
import type { Mentor, Session } from "@shared/schema";
import type { User } from "@shared/models/auth";
import { format } from "date-fns";

type SessionWithMentor = Session & { mentor?: Mentor & { user?: User } };

export default function Dashboard() {
  const { user, isAuthenticated, isLoading: authLoading } = useAuth();

  const { data: sessions = [], isLoading: sessionsLoading } = useQuery<SessionWithMentor[]>({
    queryKey: ["/api/sessions"],
    enabled: isAuthenticated,
  });

  const { data: savedMentors = [], isLoading: mentorsLoading } = useQuery<(Mentor & { user?: User })[]>({
    queryKey: ["/api/saved-mentors"],
    enabled: isAuthenticated,
  });

  const upcomingSessions = sessions.filter(s => s.status === "pending" || s.status === "confirmed");
  const completedSessions = sessions.filter(s => s.status === "completed");

  const stats = [
    { label: "Sessions Completed", value: completedSessions.length, icon: Video },
    { label: "Hours Learned", value: Math.round(completedSessions.reduce((sum, s) => sum + s.duration, 0) / 60), icon: Clock },
    { label: "Mentors Saved", value: savedMentors.length, icon: Star },
    { label: "Upcoming", value: upcomingSessions.length, icon: Trophy },
  ];

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return (first + last).toUpperCase() || "U";
  };

  const formatSessionDate = (dateStr: string | Date | null) => {
    if (!dateStr) return "TBD";
    const date = new Date(dateStr);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) return "Today";
    if (date.toDateString() === tomorrow.toDateString()) return "Tomorrow";
    return format(date, "MMM d");
  };

  const formatSessionTime = (dateStr: string | Date | null) => {
    if (!dateStr) return "";
    return format(new Date(dateStr), "h:mm a");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Skeleton className="h-10 w-64 mb-2" />
          <Skeleton className="h-6 w-48 mb-8" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24" />
            ))}
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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
                  {sessionsLoading ? (
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <Skeleton key={i} className="h-20" />
                      ))}
                    </div>
                  ) : upcomingSessions.length > 0 ? (
                    <div className="space-y-4">
                      {upcomingSessions.slice(0, 3).map((session) => (
                        <div
                          key={session.id}
                          className="flex items-center gap-4 p-3 rounded-md bg-muted/50"
                          data-testid={`card-session-${session.id}`}
                        >
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={session.mentor?.user?.profileImageUrl || ""} />
                            <AvatarFallback>
                              {getInitials(session.mentor?.user?.firstName, session.mentor?.user?.lastName)}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium truncate">
                                {session.mentor?.user?.firstName} {session.mentor?.user?.lastName}
                              </h4>
                              <Badge variant="secondary" className="shrink-0">
                                {session.type}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {session.subject} - {session.duration} min
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="font-medium">{formatSessionDate(session.scheduledAt)}</p>
                            <p className="text-sm text-muted-foreground">{formatSessionTime(session.scheduledAt)}</p>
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

              {/* Saved Mentors */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <CardTitle>Your Saved Mentors</CardTitle>
                  <Link href="/browse">
                    <Button variant="ghost" size="sm" className="gap-1" data-testid="button-find-more">
                      Find More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  {mentorsLoading ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[1, 2].map((i) => (
                        <Skeleton key={i} className="h-48" />
                      ))}
                    </div>
                  ) : savedMentors.length > 0 ? (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {savedMentors.slice(0, 4).map((mentor) => (
                        <MentorCard key={mentor.id} mentor={mentor as Mentor & { user: User }} compact />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Star className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No saved mentors yet</p>
                      <Link href="/browse">
                        <Button variant="link" className="mt-2">
                          Browse mentors to save your favorites
                        </Button>
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Learning Progress */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-4">
                  <CardTitle className="text-lg">Your Progress</CardTitle>
                  <Button variant="ghost" size="icon" data-testid="button-add-goal">
                    <Target className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">Sessions This Month</p>
                        <p className="text-xs text-muted-foreground">Keep up the momentum!</p>
                      </div>
                      <span className="text-sm font-medium">{sessions.length}</span>
                    </div>
                    <Progress value={Math.min(sessions.length * 10, 100)} className="h-2" />
                  </div>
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
