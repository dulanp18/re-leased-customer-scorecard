# Re-Leased Scorecard Assessment

A comprehensive web-based scorecard application designed for real estate professionals to evaluate their business operations across 6 critical pillars. This tool provides personalized performance insights, actionable recommendations, and professional PDF reports.

![Re-Leased Scorecard](https://img.shields.io/badge/Assessment-Re--Leased-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue)

---

## 🎯 Overview

The Re-Leased Scorecard Assessment helps property management businesses identify strengths and opportunities for improvement through a structured 30-question evaluation. Users receive:

- **Performance Scores** across 6 key business areas
- **Performance Tier Classification** (Foundational → Developing → Proficient → Leading)
- **Personalized Recommendations** tailored to their lowest-scoring areas
- **Professional PDF Reports** with visual scorecard results
- **Lead Capture Integration** via HubSpot forms

---

## ✨ Key Features

### 📊 Comprehensive Assessment
- **30 Questions** across 6 critical business pillars
- **Conditional Logic** - Advanced questions unlock based on performance
- **Multi-step Form** with intuitive section-based navigation
- **Progress Tracking** with visual indicators

### 🎯 Six Assessment Pillars

1. **Business Foundations** - Core systems and processes
2. **Lease & Tenant Management** - Agreement and relationship management
3. **Property Operations** - Day-to-day operational efficiency
4. **Financial Operations** - Financial processes and reporting
5. **Compliance & Governance** - Regulatory and governance requirements
6. **Stakeholder Relations** - Landlord, investor, and team management

### 📈 Smart Scoring System
- **0-4 Point Scale** per question (0 = None, 4 = Best-in-class)
- **Normalized Section Scores** (0-100 scale)
- **Equal Weighting** - Each section contributes 16.67% to overall score
- **Performance Tiers**:
  - 🔴 **Foundational** (0-49): Significant improvement needed
  - 🟡 **Developing** (50-69): Good foundation with optimization opportunities
  - 🔵 **Proficient** (70-84): Strong systems and processes
  - 🟢 **Leading** (85-100): Industry-leading practices

### 📄 PDF Report Generation
- **Visual Screenshot Export** - Captures the exact results display
- **Single-Page Format** - Complete assessment on one professional page
- **Branded Design** - Matches app's visual identity (#FFFDF3 background)
- **Automated Generation** - Creates after HubSpot form submission

### 🔗 HubSpot Integration
- **Lead Capture** - Collects user information upon assessment completion
- **Hidden Fields** - Automatically populates with assessment data
- **Section Performance** - Sends tier classification for each pillar
- **Business Context** - Includes tenancy count and team size

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **TypeScript** - Type-safe development
- **Vite** - Lightning-fast build tool
- **Wouter** - Lightweight client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Shadcn/ui** - Beautiful, accessible component library built on Radix UI
- **TanStack Query** - Powerful server state management
- **React Hook Form** - Performant form handling with Zod validation

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **TypeScript** - End-to-end type safety
- **Drizzle ORM** - Type-safe database operations
- **PostgreSQL** - Reliable relational database (Neon serverless)
- **Express Session** - Session management with PostgreSQL store

### Key Libraries
- **html2canvas** - Client-side screenshot generation
- **jsPDF** - PDF creation from canvas
- **Zod** - Schema validation
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icon set

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- PostgreSQL database (or Neon serverless account)
- HubSpot account with form ID (optional for lead capture)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/dulanp18/re-leased-scorecard-prospect.git
   cd re-leased-scorecard-prospect
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file or configure in your hosting platform:
   ```env
   DATABASE_URL=postgresql://user:password@host:port/database
   NODE_ENV=development
   ```

4. **Initialize the database**
   ```bash
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Access the application**
   
   Open your browser to `http://localhost:5000`

---

## 📊 Assessment Scoring System

### How Scoring Works

Each question offers 5 answer choices worth different points:

| Points | Capability Level | Example |
|--------|-----------------|---------|
| 0 | None/Minimal | "No", "Not at all" |
| 1 | Very Basic | "Manually", "Exploring tools" |
| 2 | Some Capability | "Partially cloud", "Some workflows" |
| 3 | Good Capability | "Fully cloud", "Many workflows" |
| 4 | Excellent/Best-in-class | "Cloud + mobile-first", "AI embedded" |

### Section Score Calculation

Each section's score is calculated as:

```
Section Score = (Total Points Earned / Maximum Possible Points) × 100
```

- Each section contains 5 scored questions
- Maximum points per question = 4
- Maximum points per section = 20
- Result is normalized to 0-100 scale

### Overall Score

```
Overall Score = Average of all 6 section scores (rounded)
```

Each section contributes equally (16.67%) to the final score.

### Special Features

- **Conditional Questions**: Some questions only appear if previous answers score above a threshold
- **Data Collection Questions**: Numeric inputs (tenancy count, team size) don't affect scores but provide context

---

## 📁 Project Structure

```
re-leased-scorecard-prospect/
├── client/                        # Frontend React application
│   ├── public/
│   │   └── images/               # Welcome page screenshots and assets
│   ├── src/
│   │   ├── components/           # React components
│   │   │   ├── ui/              # Shadcn/ui components
│   │   │   ├── AssessmentForm.tsx
│   │   │   └── ResultsDashboard.tsx
│   │   ├── context/             # React Context providers
│   │   │   └── AssessmentContext.tsx
│   │   ├── lib/                 # Utility functions
│   │   │   ├── assessmentData.ts    # Questions and scoring logic
│   │   │   └── queryClient.ts       # TanStack Query setup
│   │   ├── pages/               # Page components
│   │   │   ├── Welcome.tsx
│   │   │   ├── Assessment.tsx
│   │   │   └── Results.tsx
│   │   ├── App.tsx              # Main app with routing
│   │   └── index.css            # Global styles
├── server/                       # Backend Express application
│   ├── routes.ts                # API endpoints
│   ├── storage.ts               # Database interface
│   └── index.ts                 # Server entry point
├── shared/                       # Shared types and schemas
│   └── schema.ts                # Drizzle database schema
└── package.json                 # Dependencies and scripts
```

---

## 🔧 Key Scripts

```bash
npm run dev          # Start development server (frontend + backend)
npm run build        # Build for production
npm run db:push      # Push database schema changes
npm run db:studio    # Open Drizzle Studio (database GUI)
```

---

## 🌐 Deployment

### Deploy on Replit

This application is optimized for deployment on Replit:

1. **Import your repository** to Replit
2. **Configure environment variables** in Replit Secrets:
   - `DATABASE_URL` - Your PostgreSQL connection string
3. **Run the application** - Replit will automatically detect and run `npm run dev`
4. **Publish** - Use Replit's deployment feature to make it publicly accessible

### Deploy Elsewhere

For other platforms (Vercel, Render, Railway, etc.):

1. Build the application: `npm run build`
2. Serve the built files from `dist/`
3. Ensure PostgreSQL database is accessible
4. Set environment variables on your platform

---

## 📝 Customization

### Update Assessment Questions

Edit `client/src/lib/assessmentData.ts` to:
- Add/remove questions
- Modify answer options and scoring
- Adjust performance tier thresholds
- Update recommendations

### Customize Branding

- **Colors**: Modify `client/src/index.css` CSS variables
- **Logo**: Replace images in `client/public/images/`
- **Copy**: Update text in `Welcome.tsx` and other components

### HubSpot Integration

Update the form ID in `client/src/components/ResultsDashboard.tsx`:

```typescript
formId: "YOUR-HUBSPOT-FORM-ID"
portalId: "YOUR-PORTAL-ID"
```

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ for Real Estate Businesses**
