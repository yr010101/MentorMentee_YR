import { useRoute, Link } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Star,
  Globe,
  Clock,
  Calendar,
  MessageCircle,
  Heart,
  Share2,
  CheckCircle,
  Video,
  GraduationCap,
  Briefcase,
  ArrowLeft,
} from "lucide-react";
import { useState } from "react";
import type { Mentor } from "@shared/schema";
import type { User } from "@shared/models/auth";

const mentorData: Mentor & { user: User } = {
  id: "1",
  userId: "u1",
  bio: "I'm a passionate educator with over 10 years of experience teaching mathematics to high school and college students. My approach focuses on building a strong foundation and making complex concepts accessible through real-world applications and visual explanations.\n\nI believe every student can excel in mathematics with the right guidance and support. Whether you're struggling with algebra basics or preparing for advanced calculus, I'm here to help you build confidence and achieve your goals.",
  headline: "Math Professor at Stanford University",
  expertise: ["Calculus", "Statistics", "Algebra", "Geometry", "Trigonometry", "Pre-Calculus"],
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
  credentials: "PhD in Mathematics, Stanford University",
  education: "Stanford University",
  experience: "10+ years teaching experience",
  user: {
    id: "u1",
    email: "sarah@example.com",
    firstName: "Sarah",
    lastName: "Chen",
    profileImageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
};

const reviews = [
  {
    id: "1",
    studentName: "Emily R.",
    rating: 5,
    comment: "Dr. Chen is amazing! She helped me understand calculus concepts I've been struggling with for months. Her explanations are clear and she's very patient.",
    date: "2 weeks ago",
  },
  {
    id: "2",
    studentName: "Michael T.",
    rating: 5,
    comment: "Best math tutor I've ever had. She makes everything so easy to understand and actually fun to learn.",
    date: "1 month ago",
  },
  {
    id: "3",
    studentName: "Jessica K.",
    rating: 4,
    comment: "Very helpful with SAT math prep. Improved my score by 150 points! Highly recommend.",
    date: "1 month ago",
  },
];

const availability = [
  { day: "Monday", slots: ["9:00 AM", "2:00 PM", "4:00 PM"] },
  { day: "Tuesday", slots: ["10:00 AM", "3:00 PM"] },
  { day: "Wednesday", slots: ["9:00 AM", "11:00 AM", "2:00 PM"] },
  { day: "Thursday", slots: ["10:00 AM", "4:00 PM"] },
  { day: "Friday", slots: ["9:00 AM", "1:00 PM"] },
];

export default function MentorProfile() {
  const [, params] = useRoute("/mentor/:id");
  const [isSaved, setIsSaved] = useState(false);

  const mentor = mentorData;
  const rating = parseFloat(mentor.rating?.toString() || "0");

  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return (first + last).toUpperCase() || "M";
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <Link href="/browse">
            <Button variant="ghost" className="mb-6 gap-2" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
              Back to Mentors
            </Button>
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-6">
                    <div className="relative shrink-0">
                      <Avatar className="h-28 w-28">
                        <AvatarImage src={mentor.user?.profileImageUrl || undefined} alt={mentor.user?.firstName || "Mentor"} />
                        <AvatarFallback className="text-2xl">
                          {getInitials(mentor.user?.firstName, mentor.user?.lastName)}
                        </AvatarFallback>
                      </Avatar>
                      {mentor.isOnline && (
                        <span className="absolute bottom-1 right-1 block h-4 w-4 rounded-full bg-status-online ring-2 ring-background" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <h1 className="text-2xl font-bold" data-testid="text-mentor-name">
                            {mentor.user?.firstName} {mentor.user?.lastName}
                          </h1>
                          <p className="text-muted-foreground font-serif italic" data-testid="text-mentor-headline">
                            {mentor.headline}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsSaved(!isSaved)}
                            data-testid="button-save-mentor"
                          >
                            <Heart className={`h-5 w-5 ${isSaved ? "fill-red-500 text-red-500" : ""}`} />
                          </Button>
                          <Button variant="ghost" size="icon" data-testid="button-share">
                            <Share2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-medium">{rating.toFixed(1)}</span>
                          <span className="text-muted-foreground">({mentor.reviewCount} reviews)</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          <span>{mentor.sessionCount} sessions</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Globe className="h-4 w-4" />
                          <span>{mentor.country}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{mentor.timezone?.split("/")[1]?.replace("_", " ")}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mt-4">
                        {mentor.expertise?.map((skill) => (
                          <Badge key={skill} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tabs */}
              <Tabs defaultValue="about">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews ({mentor.reviewCount})</TabsTrigger>
                  <TabsTrigger value="availability">Availability</TabsTrigger>
                </TabsList>

                <TabsContent value="about" className="space-y-6 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>About Me</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground whitespace-pre-line" data-testid="text-mentor-bio">
                        {mentor.bio}
                      </p>
                    </CardContent>
                  </Card>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <GraduationCap className="h-4 w-4" />
                          Education
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{mentor.credentials}</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base flex items-center gap-2">
                          <Briefcase className="h-4 w-4" />
                          Experience
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{mentor.experience}</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Languages</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {mentor.languages?.map((lang) => (
                          <Badge key={lang} variant="outline">
                            {lang}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reviews" className="space-y-4 mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Rating Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-4xl font-bold">{rating.toFixed(1)}</div>
                          <div className="flex gap-0.5 justify-center my-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.round(rating) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                          <div className="text-sm text-muted-foreground">{mentor.reviewCount} reviews</div>
                        </div>
                        <div className="flex-1 space-y-2">
                          {[5, 4, 3, 2, 1].map((stars) => (
                            <div key={stars} className="flex items-center gap-2">
                              <span className="text-sm w-3">{stars}</span>
                              <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                              <Progress value={stars === 5 ? 85 : stars === 4 ? 12 : 3} className="h-2 flex-1" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                              <AvatarFallback>{review.studentName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{review.studentName}</p>
                              <p className="text-xs text-muted-foreground">{review.date}</p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mt-3">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="availability" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Available Time Slots</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {availability.map((day) => (
                          <div key={day.day} className="flex items-start gap-4">
                            <div className="w-24 font-medium">{day.day}</div>
                            <div className="flex flex-wrap gap-2">
                              {day.slots.map((slot) => (
                                <Badge key={slot} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground">
                                  {slot}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground mt-4">
                        Times shown in your local timezone (Pacific Time)
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar - Booking */}
            <div className="space-y-4">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Book a Session</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 rounded-md bg-muted/50">
                    <span className="font-medium">Hourly Rate</span>
                    <span className="text-xl font-bold">${mentor.hourlyRate}/hr</span>
                  </div>

                  <div className="space-y-2">
                    <Button className="w-full gap-2" size="lg" data-testid="button-quick-question">
                      <MessageCircle className="h-4 w-4" />
                      Quick Question (15 min)
                    </Button>
                    <Button variant="outline" className="w-full gap-2" size="lg" data-testid="button-book-coaching">
                      <Calendar className="h-4 w-4" />
                      Coaching Session (30 min)
                    </Button>
                    <Button variant="outline" className="w-full gap-2" size="lg" data-testid="button-book-mentorship">
                      <Video className="h-4 w-4" />
                      Mentorship (1 hour)
                    </Button>
                  </div>

                  <div className="pt-4 border-t space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Free cancellation up to 24 hours before</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Money-back guarantee</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Verified mentor credentials</span>
                    </div>
                  </div>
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
