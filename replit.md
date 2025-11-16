# Real Estate Assessment Tool

## Overview

This is a comprehensive web-based scorecard tool designed exclusively for existing Re-Leased customers, built as a full-stack TypeScript application. The tool evaluates property management businesses across 6 key pillars through 28 visible questions (plus 2 auto-populated hidden questions), providing personalized scores and recommendations. Features Re-Leased-specific branding throughout and integrates Credia AI tool mentions.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens
- **State Management**: React Context API for assessment state
- **Data Fetching**: TanStack React Query for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **API Design**: RESTful endpoints with JSON responses
- **Session Management**: Express sessions with PostgreSQL store

### Database Schema
- **Users Table**: Basic user authentication (id, username, password)
- **Assessment Results Table**: Stores completed assessments with:
  - User contact information (email, company name)
  - Answer data as JSON
  - Calculated scores and performance tier
  - Completion timestamp

## Key Components

### Assessment Engine
- **Multi-step Form**: 6 sections with 28 visible questions (plus 2 auto-populated hidden questions for existing customers)
- **Auto-Populated Questions**: Q1.1 (cloud-based PMS) and Q5.5 (data security) automatically scored at 4 for Re-Leased customers
- **Scoring System**: 0-4 point scale per question, normalized to 0-100 per section
- **Conditional Logic**: Dynamic question visibility based on previous answers
- **Progress Tracking**: Visual progress bar with section-based indicators
- **Performance Tiers**: Foundational (0-49), Developing (50-69), Proficient (70-84), Leading (85-100)
- **Re-Leased Branding**: All references updated from generic "PMS" to "Re-Leased"
- **Credia AI Integration**: Mentions in questions Q1.3, Q3.1, Q3.2, Q4.5

### Results Dashboard
- **Overall Score Display**: Immediate visibility of total performance score and tier
- **Form-Gated Details**: HubSpot form capture required to unlock section breakdown and recommendations
- **Score Visualization**: Color-coded section scores with visual progress bars (unlocked after form submission)
- **Personalized Recommendations**: Targeted advice for lowest-scoring areas (unlocked after form submission)
- **PDF Export**: Client-side PDF generation with assessment results
- **Lead Capture**: HubSpot form integration with assessment data submission

### UI/UX Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Visual Consistency**: Custom color scheme with section-specific branding
- **Interactive Elements**: Hover states, focus indicators, smooth transitions

## Data Flow

1. **Assessment Start**: User navigates from welcome page to assessment form
2. **Question Navigation**: Progressive disclosure with section-based navigation
3. **Answer Storage**: Client-side state management with context provider
4. **Score Calculation**: Real-time scoring with conditional question handling
5. **Results Generation**: Performance tier determination and recommendation engine
6. **Data Persistence**: Email capture followed by database storage via REST API
7. **PDF Generation**: Client-side report generation with assessment summary

## External Dependencies

### Frontend Dependencies
- **UI Components**: Radix UI primitives for accessible components
- **Icons**: Lucide React for consistent iconography
- **PDF Generation**: jsPDF for client-side report generation
- **Date Handling**: date-fns for date formatting and manipulation
- **Validation**: Zod for schema validation and type safety

### Backend Dependencies
- **Database**: Neon Database serverless PostgreSQL
- **ORM**: Drizzle ORM for type-safe database operations
- **Session Store**: connect-pg-simple for PostgreSQL session storage
- **Development**: tsx for TypeScript execution in development

### Development Tools
- **Build**: Vite with React plugin and TypeScript support
- **Linting**: TypeScript compiler for type checking
- **Database**: Drizzle Kit for schema migrations and management

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds optimized React bundle to `dist/public`
- **Backend**: esbuild bundles Express server to `dist/index.js`
- **Assets**: Static assets served from build directory

### Environment Configuration
- **Database**: `DATABASE_URL` environment variable for Neon connection
- **Development**: NODE_ENV-based configuration switching
- **Production**: Optimized builds with tree shaking and minification

### Hosting Requirements
- **Node.js**: Runtime environment for Express server
- **PostgreSQL**: Database connection (Neon serverless recommended)
- **Static Files**: Efficient serving of built React application
- **Environment Variables**: Secure configuration management

## Changelog

- November 16, 2025: Converted to existing customer version
  - Added auto-populated hidden questions (Q1.1 cloud PMS, Q5.5 data security) with score 4
  - Removed data collection questions Q2.6 (lease count) and Q3.6 (team members)
  - Replaced all "PMS" references with "Re-Leased" branding
  - Integrated Credia AI mentions in questions Q1.3, Q3.1, Q3.2, Q4.5
  - Fixed scoring logic to properly include auto-populated questions without double-counting
  - Corrected question numbering to start at 1 for visible questions in Business Foundations
  - Removed personalized action plan images from Welcome page
  - Restructured results page: form capture now gates section performance details (overall score remains visible, detailed breakdown unlocks after form submission)
- July 01, 2025: Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.