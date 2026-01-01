import { useState } from "react";
import { Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useAuth } from "@/hooks/use-auth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import {
  Clock,
  Video,
  MessageSquare,
  CalendarDays,
} from "lucide-react";
import { format, isSameDay } from "date-fns";
import type { Session, Mentor } from "@shared/schema";
import type { User } from "@shared/models/auth";

type SessionWithMentor = Session & { mentor?: Mentor & { user?: User } };

const typeLabels: Record<string, string> = {
  quick_question: "Quick Question",
  coaching: "Coaching",
  mentorship: "Mentorship",
};

export default function Schedule() {
  const { isAuthenticated } = useAuth();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [activeTab, setActiveTab] = useState("upcoming");

  const { data: sessions = [], isLoading } = useQuery<SessionWithMentor[]>({
    queryKey: ["/api/sessions"],
    enabled: isAuthenticated,
  });

  const cancelSessionMutation = useMutation({
    mutationFn: async (sessionId: string) => {
      return apiRequest(`/api/sessions/${sessionId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: "cancelled" }),
        headers: { "Content-Type": "application/json" },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });
    },
  });

  const upcomingSessions = sessions.filter((s) => s.status === "pending" || s.status === "confirmed");
  const completedSessions = sessions.filter((s) => s.status === "completed");
  const cancelledSessions = sessions.filter((s) => s.status === "cancelled");

  const sessionsForSelectedDate = selectedDate
    ? sessions.filter((s) => s.scheduledAt && isSameDay(new Date(s.scheduledAt), selectedDate))
    : [];

  const datesWithSessions = upcomingSessions
    .filter((s) => s.scheduledAt)
    .map((s) => new Date(s.scheduledAt!));

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return (first + last).toUpperCase() || "M";
  };

  const totalHours = Math.round(completedSessions.reduce((sum, s) => sum + s.duration, 0) / 60);

  const SessionCard = ({ session }: { session: SessionWithMentor }) => (
    <Card key={session.id} data-testid={`session-card-${session.id}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-12 w-12 shrink-0">
            <AvatarImage src={session.mentor?.user?.profileImageUrl || ""} />
            <AvatarFallback>
              {getInitials(session.mentor?.user?.firstName, session.mentor?.user?.lastName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold">
                  {session.mentor?.user?.firstName} {session.mentor?.user?.lastName}
                </h3>
                <p className="text-sm text-muted-foreground">{session.subject}</p>
              </div>
              <Badge
                variant={
                  session.status === "pending" || session.status === "confirmed"
                    ? "default"
                    : session.status === "completed"
                    ? "secondary"
                    : "destructive"
                }
              >
                {session.status === "pending" || session.status === "confirmed"
                  ? typeLabels[session.type] || session.type
                  : session.status}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <CalendarDays className="h-4 w-4" />
                <span>
                  {session.scheduledAt
                    ? format(new Date(session.scheduledAt), "MMM d, yyyy")
                    : "TBD"}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>
                  {session.scheduledAt
                    ? format(new Date(session.scheduledAt), "h:mm a")
                    : "TBD"}{" "}
                  ({session.duration} min)
                </span>
              </div>
            </div>

            {session.notes && (
              <p className="mt-2 text-sm text-muted-foreground line-clamp-1">
                {session.notes}
              </p>
            )}

            {(session.status === "pending" || session.status === "confirmed") && (
              <div className="flex gap-2 mt-4">
                <Button size="sm" className="gap-1" data-testid={`button-join-${session.id}`}>
                  <Video className="h-4 w-4" />
                  Join Session
                </Button>
                <Link href={`/messages`}>
                  <Button variant="outline" size="sm" className="gap-1" data-testid={`button-message-${session.id}`}>
                    <MessageSquare className="h-4 w-4" />
                    Message
                  </Button>
                </Link>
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
                        Are you sure you want to cancel your session with{" "}
                        {session.mentor?.user?.firstName} {session.mentor?.user?.lastName}?
                        This action cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="flex gap-2 justify-end mt-4">
                      <Button variant="outline">Keep Session</Button>
                      <Button
                        variant="destructive"
                        onClick={() => cancelSessionMutation.mutate(session.id)}
                        disabled={cancelSessionMutation.isPending}
                      >
                        Cancel Session
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            )}

            {session.status === "completed" && (
              <div className="flex gap-2 mt-4">
                <Link href={`/mentor/${session.mentorId}`}>
                  <Button variant="outline" size="sm" data-testid={`button-rebook-${session.id}`}>
                    Book Again
                  </Button>
                </Link>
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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <CalendarDays className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h2 className="text-xl font-semibold mb-2">Sign in to view your schedule</h2>
            <p className="text-muted-foreground">Manage your mentorship sessions</p>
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
                          <AvatarImage src={session.mentor?.user?.profileImageUrl || ""} />
                          <AvatarFallback>
                            {getInitials(session.mentor?.user?.firstName, session.mentor?.user?.lastName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{session.subject}</p>
                          <p className="text-xs text-muted-foreground">
                            {session.scheduledAt
                              ? format(new Date(session.scheduledAt), "h:mm a")
                              : "TBD"}
                          </p>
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
                    <span className="text-sm text-muted-foreground">Upcoming</span>
                    <span className="font-medium">{upcomingSessions.length} sessions</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Total Completed</span>
                    <span className="font-medium">{completedSessions.length} sessions</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Hours Learned</span>
                    <span className="font-medium">{totalHours} hours</span>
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
                  {isLoading ? (
                    <div className="space-y-4">
                      {[1, 2].map((i) => (
                        <Skeleton key={i} className="h-32" />
                      ))}
                    </div>
                  ) : upcomingSessions.length > 0 ? (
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
                          <Link href="/browse">Find a Mentor</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="completed" className="space-y-4 mt-6">
                  {isLoading ? (
                    <Skeleton className="h-32" />
                  ) : completedSessions.length > 0 ? (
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
                  {isLoading ? (
                    <Skeleton className="h-32" />
                  ) : cancelledSessions.length > 0 ? (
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
