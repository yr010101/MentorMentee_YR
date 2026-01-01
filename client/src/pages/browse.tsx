import { useState, useMemo } from "react";
import { useLocation } from "wouter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { MentorCard } from "@/components/mentor-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Search, SlidersHorizontal, X, Star, Globe, Clock } from "lucide-react";
import type { Mentor } from "@shared/schema";
import type { User } from "@shared/models/auth";

const mockMentors: (Mentor & { user: User })[] = [
  {
    id: "1",
    userId: "u1",
    bio: "Passionate educator with 10+ years of experience teaching calculus and statistics.",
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
    bio: "Physics enthusiast who loves breaking down complex theories into digestible concepts.",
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
    bio: "Bilingual language teacher specializing in conversational French and Spanish.",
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
  {
    id: "4",
    userId: "u4",
    bio: "Creative coding instructor who makes programming fun and accessible for all ages.",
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
    videoIntroUrl: null,
    credentials: "MS in Computer Science",
    education: "IIT Delhi",
    experience: "7 years",
    user: {
      id: "u4",
      email: "priya@example.com",
      firstName: "Priya",
      lastName: "Sharma",
      profileImageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  {
    id: "5",
    userId: "u5",
    bio: "Music teacher with conservatory training, specializing in piano and music theory.",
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
    videoIntroUrl: null,
    credentials: "DMA in Piano Performance",
    education: "Berlin University of Arts",
    experience: "15 years",
    user: {
      id: "u5",
      email: "hans@example.com",
      firstName: "Hans",
      lastName: "Mueller",
      profileImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  {
    id: "6",
    userId: "u6",
    bio: "Biology and chemistry expert passionate about making science approachable.",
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
    videoIntroUrl: null,
    credentials: "PhD in Biochemistry",
    education: "Harvard University",
    experience: "9 years",
    user: {
      id: "u6",
      email: "wei@example.com",
      firstName: "Wei",
      lastName: "Lin",
      profileImageUrl: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
];

const subjects = [
  "Mathematics",
  "Science",
  "Languages",
  "Coding",
  "Music",
  "Arts",
  "History",
  "Study Skills",
];

const languages = ["English", "Spanish", "French", "Mandarin", "German", "Hindi"];

export default function Browse() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] || "");
  
  const [searchQuery, setSearchQuery] = useState(params.get("q") || "");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [minRating, setMinRating] = useState([0]);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [sortBy, setSortBy] = useState("rating");

  const filteredMentors = useMemo(() => {
    let result = [...mockMentors];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (m) =>
          m.user?.firstName?.toLowerCase().includes(query) ||
          m.user?.lastName?.toLowerCase().includes(query) ||
          m.bio?.toLowerCase().includes(query) ||
          m.expertise?.some((e) => e.toLowerCase().includes(query))
      );
    }

    if (onlineOnly) {
      result = result.filter((m) => m.isOnline);
    }

    if (minRating[0] > 0) {
      result = result.filter((m) => parseFloat(m.rating?.toString() || "0") >= minRating[0]);
    }

    if (selectedLanguages.length > 0) {
      result = result.filter((m) =>
        m.languages?.some((l) => selectedLanguages.includes(l))
      );
    }

    switch (sortBy) {
      case "rating":
        result.sort((a, b) => parseFloat(b.rating?.toString() || "0") - parseFloat(a.rating?.toString() || "0"));
        break;
      case "reviews":
        result.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
        break;
      case "price-low":
        result.sort((a, b) => parseFloat(a.hourlyRate || "0") - parseFloat(b.hourlyRate || "0"));
        break;
      case "price-high":
        result.sort((a, b) => parseFloat(b.hourlyRate || "0") - parseFloat(a.hourlyRate || "0"));
        break;
    }

    return result;
  }, [searchQuery, selectedSubjects, selectedLanguages, onlineOnly, minRating, sortBy]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedSubjects([]);
    setSelectedLanguages([]);
    setOnlineOnly(false);
    setMinRating([0]);
    setPriceRange([0, 100]);
  };

  const activeFilterCount =
    (selectedSubjects.length > 0 ? 1 : 0) +
    (selectedLanguages.length > 0 ? 1 : 0) +
    (onlineOnly ? 1 : 0) +
    (minRating[0] > 0 ? 1 : 0);

  const FilterContent = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <Globe className="h-4 w-4" />
          Languages
        </h4>
        <div className="space-y-2">
          {languages.map((lang) => (
            <div key={lang} className="flex items-center space-x-2">
              <Checkbox
                id={`lang-${lang}`}
                checked={selectedLanguages.includes(lang)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedLanguages([...selectedLanguages, lang]);
                  } else {
                    setSelectedLanguages(selectedLanguages.filter((l) => l !== lang));
                  }
                }}
              />
              <Label htmlFor={`lang-${lang}`} className="text-sm cursor-pointer">
                {lang}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <Clock className="h-4 w-4" />
          Availability
        </h4>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="online-only"
            checked={onlineOnly}
            onCheckedChange={(checked) => setOnlineOnly(checked as boolean)}
          />
          <Label htmlFor="online-only" className="text-sm cursor-pointer">
            Online now
          </Label>
        </div>
      </div>

      <div>
        <h4 className="font-medium mb-3 flex items-center gap-2">
          <Star className="h-4 w-4" />
          Minimum Rating
        </h4>
        <Slider
          value={minRating}
          onValueChange={setMinRating}
          max={5}
          step={0.5}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Any</span>
          <span>{minRating[0] > 0 ? `${minRating[0]}+` : "Any"}</span>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button variant="outline" size="sm" onClick={clearFilters} className="w-full">
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" data-testid="text-browse-title">
            Find Your Perfect Mentor
          </h1>
          <p className="text-muted-foreground">
            Browse our network of {mockMentors.length}+ expert mentors ready to help you succeed.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge variant="secondary" className="ml-auto">
                      {activeFilterCount}
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FilterContent />
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search and Sort Bar */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search by name, subject, or skill..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  data-testid="input-browse-search"
                />
              </div>
              <div className="flex gap-2">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-40" data-testid="select-sort">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Top Rated</SelectItem>
                    <SelectItem value="reviews">Most Reviews</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>

                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="lg:hidden" data-testid="button-mobile-filters">
                      <SlidersHorizontal className="h-4 w-4" />
                      {activeFilterCount > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                          {activeFilterCount}
                        </span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent>
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterContent />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {/* Active Filters */}
            {(selectedLanguages.length > 0 || onlineOnly || minRating[0] > 0) && (
              <div className="flex flex-wrap gap-2 mb-4">
                {selectedLanguages.map((lang) => (
                  <Badge key={lang} variant="secondary" className="gap-1">
                    {lang}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => setSelectedLanguages(selectedLanguages.filter((l) => l !== lang))}
                    />
                  </Badge>
                ))}
                {onlineOnly && (
                  <Badge variant="secondary" className="gap-1">
                    Online Now
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setOnlineOnly(false)} />
                  </Badge>
                )}
                {minRating[0] > 0 && (
                  <Badge variant="secondary" className="gap-1">
                    {minRating[0]}+ Rating
                    <X className="h-3 w-3 cursor-pointer" onClick={() => setMinRating([0])} />
                  </Badge>
                )}
              </div>
            )}

            {/* Results Count */}
            <p className="text-sm text-muted-foreground mb-4" data-testid="text-results-count">
              {filteredMentors.length} mentor{filteredMentors.length !== 1 ? "s" : ""} found
            </p>

            {/* Mentor Grid */}
            {filteredMentors.length > 0 ? (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredMentors.map((mentor) => (
                  <MentorCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground mb-4">
                    No mentors found matching your criteria.
                  </p>
                  <Button variant="outline" onClick={clearFilters}>
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
