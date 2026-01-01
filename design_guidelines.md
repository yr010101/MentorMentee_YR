# Design Guidelines: Global Student-Mentor Platform

## Design Approach

**Reference-Based Approach** drawing from:
- **LinkedIn**: Professional profile presentation and connection trust signals
- **Duolingo**: Approachable, friendly education aesthetic
- **Calendly**: Clean scheduling interfaces
- **Notion**: Organized information hierarchy

**Core Principle**: Build trust through clarity while maintaining warmth and approachability for K12 students.

## Typography

**Font Stack**: Inter (primary), Georgia (educational accent)
- Hero Headlines: Inter Bold, 3xl-5xl
- Section Headers: Inter Semibold, 2xl-3xl  
- Body Text: Inter Regular, base-lg
- Mentor Credentials: Georgia Italic, sm (adds trustworthiness)
- Button Text: Inter Medium, base

## Layout System

**Spacing Units**: Tailwind 4, 6, 8, 12, 16, 24 for consistent rhythm

**Containers**:
- Max-width: 7xl for full sections
- Content max-width: 5xl for readability
- Card grids: 4-6 spacing between items

**Mobile-First Grid**:
- Mobile: Single column (grid-cols-1)
- Tablet: 2 columns (md:grid-cols-2)
- Desktop: 3-4 columns for mentor cards (lg:grid-cols-3, xl:grid-cols-4)

## Core Components

### Navigation
- Sticky header with transparent-to-solid scroll effect
- Logo left, main nav center, user profile/CTA right
- Mobile: Hamburger menu with smooth slide-in drawer
- Quick actions: "Find a Mentor", "My Messages", "Schedule"

### Hero Section
- **Large hero image**: Diverse students and mentors collaborating (bright, educational setting)
- Headline overlay with blurred background button
- Search bar prominently featured: "What do you want to learn about?"
- Trust indicators below: "10,000+ mentors • 50+ countries • 24/7 availability"

### Mentor Cards
- Prominent profile photo (rounded-lg, not circular)
- Name + credentials badge
- 2-3 expertise tags (pills with subtle backgrounds)
- Star rating + review count
- Availability indicator (green dot = online now)
- "Quick Question" and "Book Session" CTAs
- Hover: Subtle lift (shadow-lg) and scale (scale-105)

### Messaging Interface
- Split layout: Conversation list (1/3) | Active chat (2/3)
- Message bubbles: Rounded corners, student (right-aligned), mentor (left-aligned)
- Typing indicators and read receipts
- Quick reply suggestions for students
- Mobile: Full-screen chat with back button

### Booking/Scheduling
- Calendar grid view with mentor availability
- Time slot selection with timezone auto-detection
- Session type selector: "Quick Question (15min)" | "Coaching (30min)" | "Mentorship (1hr)"
- Confirmation card with session details and add-to-calendar

### Profile Pages
**Mentor Profiles**:
- Hero banner with photo and headline
- About section with video introduction option
- Expertise areas with proficiency indicators
- Reviews and testimonials (card-based, 2-column)
- Availability calendar
- Session pricing (if applicable)

**Student Profiles**:
- Goals and interests
- Learning journey/progress
- Saved mentors
- Upcoming sessions

## Page Structure

### Landing Page (5 sections)
1. **Hero**: Large image with search, trust signals
2. **How It Works**: 3-step process with icons and descriptions (grid-cols-3)
3. **Featured Mentors**: Carousel of top mentors (scrollable cards)
4. **Categories**: Subject area cards with imagery (Science, Math, Arts, etc.)
5. **Social Proof**: Student testimonials (2-column) + stats counter
6. **Footer**: Multi-column with links, newsletter signup, social links, trust badges

### Browse Mentors
- Filter sidebar (collapsible on mobile): Subject, availability, rating, language
- Search + sort controls
- Mentor grid with pagination or infinite scroll
- Empty state with suggested searches

### Dashboard (Students)
- Welcome card with next session
- Quick action buttons (Find Mentor, Messages, Schedule)
- Recent mentors (horizontal scroll cards)
- Learning goals progress tracker
- Upcoming sessions list

## Images

**Hero Image**: Diverse group of K12 students (various ages) engaged with mentors in bright, modern learning environment. Natural lighting, authentic interaction, NOT stock photo stiffness.

**Category Cards**: Subject-specific imagery (e.g., student with microscope for Science, musical instruments for Arts)

**Mentor Photos**: Professional but approachable headshots, consistent aspect ratio (3:4)

**Testimonials**: Authentic student photos alongside quotes

## Interactions

- Smooth page transitions
- Subtle hover states on all interactive elements (no dramatic animations)
- Loading states: Skeleton screens for cards/lists
- Success animations: Checkmark bounce for booking confirmations
- Micro-interactions: Heart animation for saving mentors

## Accessibility
- ARIA labels on all interactive elements
- Keyboard navigation throughout
- Focus indicators on all focusable elements
- Alt text for all images
- Color contrast ratio 4.5:1 minimum
- Form validation with clear error messages