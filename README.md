# Re-Leased Customer Scorecard Assessment

A comprehensive web-based scorecard application designed exclusively for existing Re-Leased customers to evaluate their business operations across 6 critical pillars. This tool provides personalized performance insights with Re-Leased-specific branding and Credia AI integration mentions.

![Re-Leased Scorecard](https://img.shields.io/badge/Assessment-Re--Leased-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue)

---

## 🎯 Overview

The Re-Leased Customer Scorecard Assessment helps existing Re-Leased customers identify strengths and opportunities for improvement through a streamlined evaluation. The assessment features:

- **28 Visible Questions** across 6 key business areas
- **2 Auto-Populated Questions** (cloud-based PMS and data security) automatically scored at maximum for Re-Leased customers
- **Performance Scores** with tier classification (Foundational → Developing → Proficient → Leading)
- **Form-Gated Detailed Results** - Overall score shown immediately, section breakdown unlocked after HubSpot form submission
- **Re-Leased Branding** throughout the application with Credia AI tool mentions

---

## ✨ Key Features

### 📊 Comprehensive Assessment for Re-Leased Customers
- **28 Visible Questions** across 6 critical business pillars
- **2 Auto-Populated Hidden Questions** - Cloud-based PMS (Q1.1) and Data Security (Q5.5) automatically scored at 4
- **Conditional Logic** - Advanced questions unlock based on performance
- **Multi-step Form** with intuitive section-based navigation
- **Progress Tracking** with visual indicators
- **Re-Leased Branding** - All references to "PMS" replaced with "Re-Leased"
- **Credia AI Integration** - Mentioned in questions Q1.3, Q3.1, Q3.2, Q4.5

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

### 📊 Form-Gated Results Experience
- **Immediate Overall Score** - Users see their total performance score right away
- **HubSpot Form Gate** - Users must submit contact information to unlock detailed results
- **Unlocked Section Breakdown** - Complete performance analysis across all 6 pillars after form submission
- **No Recommendations Section** - Streamlined results focused on section performance scores

### 🔗 HubSpot Integration
- **Lead Capture** - Collects user information before revealing detailed section performance
- **Hidden Fields** - Automatically populates with complete scorecard data
- **Section Performance Tiers** - Sends tier classification (Foundational/Developing/Proficient/Leading) for each pillar
- **Category Fields** - Auto-populates business_foundations_category, lease_management_category, property_operations_category, financial_operations_category, compliance_governance_category, stakeholder_relations_category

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
   git clone https://github.com/dulanp18/re-leased-customer-scorecard.git
   cd re-leased-customer-scorecard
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

- Each section contains 5 scored questions (including any auto-populated questions)
- Maximum points per question = 4
- Maximum points per section = 20
- Result is normalized to 0-100 scale

### Overall Score

```
Overall Score = Average of all 6 section scores (rounded)
```

Each section contributes equally (16.67%) to the final score.

### Special Features for Existing Re-Leased Customers

- **Auto-Populated Questions**: Q1.1 (cloud-based PMS) and Q5.5 (data security) automatically initialized with score of 4 for Re-Leased customers
- **Conditional Questions**: Some questions only appear if previous answers score above a threshold
- **Hidden Questions**: The 2 auto-populated questions are hidden from the UI but included in scoring calculations

---

## 📁 Project Structure

```
re-leased-customer-scorecard/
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
formId: "83c78e2c-55f2-460b-b4d1-7811f984484b"  // Current customer scorecard form
portalId: "2560844"
region: "na1"
```

The form automatically populates hidden fields with:
- Complete scorecard summary with all questions and answers
- Performance tier for each of the 6 sections (business_foundations_category, lease_management_category, etc.)
- Overall score and performance tier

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
