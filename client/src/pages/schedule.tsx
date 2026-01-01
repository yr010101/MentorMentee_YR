import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Clock,
  Video,
  MessageSquare,
  CalendarDays,
  MapPin,
  ExternalLink,
  Check,
  X,
} from "lucide-react";
import { format, addDays, isSameDay } from "date-fns";

interface Session {
  id: string;
  mentorName: string;
  mentorImage: string;
  subject: string;
  type: "quick_question" | "coaching" | "mentorship";
  status: "upcoming" | "completed" | "cancelled";
  date: Date;
  time: string;
  duration: number;
  meetingUrl?: string;
  notes?: string;
}

const sessions: Session[] = [
  {
    id: "1",
    mentorName: "Dr. Sarah Chen",
    mentorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    subject: "Calculus",
    type: "coaching",
    status: "upcoming",
    date: new Date(),
    time: "3:00 PM",
    duration: 30,
    meetingUrl: "https://meet.google.com/abc-defg-hij",
    notes: "Review integration techniques and practice problems",
  },
  {
    id: "2",
    mentorName: "Marie Dubois",
    mentorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    subject: "French",
    type: "quick_question",
    status: "upcoming",
    date: addDays(new Date(), 1),
    time: "10:00 AM",
    duration: 15,
  },
  {
    id: "3",
    mentorName: "James Wilson",
    mentorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    subject: "Physics",
    type: "mentorship",
    status: "upcoming",
    date: addDays(new Date(), 3),
    time: "4:00 PM",
    duration: 60,
    notes: "Weekly mentorship session - focus on exam prep",
  },
  {
    id: "4",
    mentorName: "Dr. Sarah Chen",
    mentorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    subject: "Calculus",
    type: "coaching",
    status: "completed",
    date: addDays(new Date(), -2),
    time: "3:00 PM",
    duration: 30,
  },
  {
    id: "5",
    mentorName: "Priya Sharma",
    mentorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    subject: "Python",
    type: "coaching",
    status: "completed",
    date: addDays(new Date(), -5),
    time: "2:00 PM",
    duration: 30,
  },
];

const typeLabels = {
  quick_question: "Quick Question",
  coaching: "Coaching",
  mentorship: "Mentorship",
};

const typeDurations = {
  quick_question: "15 min",
  coaching: "30 min",
  mentorship: "1 hour",
};

export default function Schedule() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [activeTab, setActiveTab] = useState("upcoming");

  const upcomingSessions = sessions.filter((s) => s.status === "upcoming");
  const completedSessions = sessions.filter((s) => s.status === "completed");
  const cancelledSessions = sessions.filter((s) => s.status === "cancelled");

  const sessionsForSelectedDate = selectedDate
    ? sessions.filter((s) => isSameDay(s.date, selectedDate))
    : [];

  const datesWithSessions = sessions
    .filter((s) => s.status === "upcoming")
    .map((s) => s.date);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const SessionCard = ({ session }: { session: Session }) => (
    <Card key={session.id} data-testid={`session-card-${session.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12 shrink-0">
            <AvatarImage src={session.mentorImage} />
            <AvatarFallback>{getInitials(session.mentorName)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold">{session.mentorName}</h3>
                <p className="text-sm text-muted-foreground">{session.subject}</p>
              </div>
              <Badge
                variant={
                  session.status === "upcoming"
                    ? "default"
                    : session.status === "completed"
                    ? "secondary"
                    : "destructive"
                }
              >
                {session.status === "upcoming" ? typeLabels[session.type] : session.status}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <CalendarDays className="h-4 w-4" />
                <span>{format(session.date, "MMM d, yyyy")}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{session.time} ({session.duration} min)</span>
              </div>
            </div>

            {session.notes && (
              <p className="mt-2 text-sm text-muted-foreground line-clamp-1">
                {session.notes}
              </p>
            )}

            {session.status === "upcoming" && (
              <div className="flex gap-2 mt-4">
                <Button size="sm" className="gap-1" data-testid={`button-join-${session.id}`}>
                  <Video className="h-4 w-4" />
                  Join Session
                </Button>
                <Button variant="outline" size="sm" className="gap-1" data-testid={`button-message-${session.id}`}>
                  <MessageSquare className="h-4 w-4" />
                  Message
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                      Cancel
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Cancel Session</DialogTitle>
                      <DialogDescription>
                        Are you sure you want to cancel your session with {session.mentorName}? 
                        This action cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex gap-2 justify-end mt-4">
                      <Button variant="outline">Keep Session</Button>
                      <Button variant="destructive">Cancel Session</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {session.status === "completed" && (
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" data-testid={`button-rebook-${session.id}`}>
                  Book Again
                </Button>
                <Button variant="ghost" size="sm" data-testid={`button-review-${session.id}`}>
                  Leave Review
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2" data-testid="text-schedule-title">
              Your Schedule
            </h1>
            <p className="text-muted-foreground">
              Manage your upcoming and past sessions with mentors.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardContent className="p-4">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    modifiers={{ hasSession: datesWithSessions }}
                    modifiersStyles={{
                      hasSession: { 
                        fontWeight: "bold",
                        textDecoration: "underline",
                        textUnderlineOffset: "4px",
                      },
                    }}
                    className="w-full"
                  />
                </CardContent>
              </Card>

              {selectedDate && sessionsForSelectedDate.length > 0 && (
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">
                      {format(selectedDate, "MMMM d, yyyy")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {sessionsForSelectedDate.map((session) => (
                      <div
                        key={session.id}
                        className="flex items-center gap-3 p-2 rounded-md bg-muted/50"
                      >
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={session.mentorImage} />
                          <AvatarFallback>{getInitials(session.mentorName)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{session.subject}</p>
                          <p className="text-xs text-muted-foreground">{session.time}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

              {/* Quick Stats */}
              <Card>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">This Week</span>
                    <span className="font-medium">{upcomingSessions.length} sessions</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Completed</span>
                    <span className="font-medium">{completedSessions.length} sessions</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Hours Learned</span>
                    <span className="font-medium">18 hours</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sessions List */}
            <div className="lg:col-span-2">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList>
                  <TabsTrigger value="upcoming">
                    Upcoming ({upcomingSessions.length})
                  </TabsTrigger>
                  <TabsTrigger value="completed">
                    Completed ({completedSessions.length})
                  </TabsTrigger>
                  <TabsTrigger value="cancelled">
                    Cancelled ({cancelledSessions.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming" className="space-y-4 mt-6">
                  {upcomingSessions.length > 0 ? (
                    upcomingSessions.map((session) => (
                      <SessionCard key={session.id} session={session} />
                    ))
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <CalendarDays className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                        <p className="text-muted-foreground mb-4">
                          No upcoming sessions scheduled
                        </p>
                        <Button asChild>
                          <a href="/browse">Find a Mentor</a>
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="completed" className="space-y-4 mt-6">
                  {completedSessions.length > 0 ? (
                    completedSessions.map((session) => (
                      <SessionCard key={session.id} session={session} />
                    ))
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center text-muted-foreground">
                        No completed sessions yet
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="cancelled" className="space-y-4 mt-6">
                  {cancelledSessions.length > 0 ? (
                    cancelledSessions.map((session) => (
                      <SessionCard key={session.id} session={session} />
                    ))
                  ) : (
                    <Card>
                      <CardContent className="py-12 text-center text-muted-foreground">
                        No cancelled sessions
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
