import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import {
  Calculator,
  FlaskConical,
  Languages,
  Palette,
  BookOpen,
  Music,
  Code,
  Globe,
  Dumbbell,
  Brain,
} from "lucide-react";
import type { Subject } from "@shared/schema";

const iconMap: Record<string, React.ReactNode> = {
  Calculator: <Calculator className="h-6 w-6" />,
  FlaskConical: <FlaskConical className="h-6 w-6" />,
  Languages: <Languages className="h-6 w-6" />,
  Palette: <Palette className="h-6 w-6" />,
  BookOpen: <BookOpen className="h-6 w-6" />,
  Music: <Music className="h-6 w-6" />,
  Code: <Code className="h-6 w-6" />,
  Globe: <Globe className="h-6 w-6" />,
  Dumbbell: <Dumbbell className="h-6 w-6" />,
  Brain: <Brain className="h-6 w-6" />,
};

interface SubjectCardProps {
  subject: Subject;
}

export function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <Link href={`/browse?subject=${subject.id}`}>
      <Card
        className="group overflow-visible hover-elevate active-elevate-2 cursor-pointer transition-all"
        data-testid={`card-subject-${subject.id}`}
      >
        <CardContent className="p-6 flex flex-col items-center text-center gap-3">
          <div
            className="w-14 h-14 rounded-md flex items-center justify-center transition-transform group-hover:scale-105"
            style={{ backgroundColor: `${subject.color}20`, color: subject.color }}
          >
            {iconMap[subject.icon] || <BookOpen className="h-6 w-6" />}
          </div>
          <div>
            <h3 className="font-medium" data-testid={`text-subject-name-${subject.id}`}>
              {subject.name}
            </h3>
            {subject.description && (
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {subject.description}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
