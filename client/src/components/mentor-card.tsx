import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MessageCircle, Calendar, Globe } from "lucide-react";
import type { Mentor } from "@shared/schema";
import type { User } from "@shared/models/auth";

interface MentorCardProps {
  mentor: Mentor & { user?: User };
  compact?: boolean;
}

export function MentorCard({ mentor, compact = false }: MentorCardProps) {
  const getInitials = (firstName?: string | null, lastName?: string | null) => {
    const first = firstName?.charAt(0) || "";
    const last = lastName?.charAt(0) || "";
    return (first + last).toUpperCase() || "M";
  };

  const rating = parseFloat(mentor.rating?.toString() || "0");
  const displayRating = rating > 0 ? rating.toFixed(1) : "New";

  return (
    <Card className="group overflow-visible hover-elevate active-elevate-2 transition-all" data-testid={`card-mentor-${mentor.id}`}>
      <CardContent className={compact ? "p-4" : "p-6"}>
        <div className="flex gap-4">
          <div className="relative">
            <Avatar className={compact ? "h-12 w-12" : "h-16 w-16"}>
              <AvatarImage src={mentor.user?.profileImageUrl || undefined} alt={mentor.user?.firstName || "Mentor"} />
              <AvatarFallback className="text-lg font-medium">
                {getInitials(mentor.user?.firstName, mentor.user?.lastName)}
              </AvatarFallback>
            </Avatar>
            {mentor.isOnline && (
              <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-status-online ring-2 ring-background" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-base truncate" data-testid={`text-mentor-name-${mentor.id}`}>
                  {mentor.user?.firstName} {mentor.user?.lastName}
                </h3>
                {mentor.headline && (
                  <p className="text-sm text-muted-foreground truncate font-serif italic" data-testid={`text-mentor-headline-${mentor.id}`}>
                    {mentor.headline}
                  </p>
                )}
              </div>
              {!compact && (
                <div className="flex items-center gap-1 text-sm shrink-0">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-medium">{displayRating}</span>
                  {mentor.reviewCount > 0 && (
                    <span className="text-muted-foreground">({mentor.reviewCount})</span>
                  )}
                </div>
              )}
            </div>

            {!compact && mentor.country && (
              <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
                <Globe className="h-3 w-3" />
                <span>{mentor.country}</span>
              </div>
            )}

            {mentor.expertise && mentor.expertise.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {mentor.expertise.slice(0, compact ? 2 : 3).map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
                {mentor.expertise.length > (compact ? 2 : 3) && (
                  <Badge variant="outline" className="text-xs">
                    +{mentor.expertise.length - (compact ? 2 : 3)}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>

        {!compact && mentor.bio && (
          <p className="mt-3 text-sm text-muted-foreground line-clamp-2" data-testid={`text-mentor-bio-${mentor.id}`}>
            {mentor.bio}
          </p>
        )}
      </CardContent>

      {!compact && (
        <CardFooter className="p-4 pt-0 flex gap-2">
          <Link href={`/mentor/${mentor.id}`} className="flex-1">
            <Button variant="outline" className="w-full gap-2" data-testid={`button-quick-question-${mentor.id}`}>
              <MessageCircle className="h-4 w-4" />
              Quick Question
            </Button>
          </Link>
          <Link href={`/mentor/${mentor.id}?book=true`} className="flex-1">
            <Button className="w-full gap-2" data-testid={`button-book-session-${mentor.id}`}>
              <Calendar className="h-4 w-4" />
              Book Session
            </Button>
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}
