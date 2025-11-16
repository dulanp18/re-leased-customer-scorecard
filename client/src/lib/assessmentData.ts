export interface Question {
  id: string;
  text: string;
  options: {
    label: string;
    score: number;
  }[];
  conditional?: {
    dependsOn: string[];
    minAverageScore: number;
  };
  isNumericInput?: boolean;
  hidden?: boolean;
  autoPopulatedScore?: number;
}

export interface Section {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
  bgColor: string;
  borderColor: string;
  questions: Question[];
}

export const assessmentData: Section[] = [
  {
    id: 1,
    name: "Business Foundations",
    description: "How well-established are your core business systems and processes?",
    icon: "fas fa-building",
    color: "bg-slate-600",
    bgColor: "bg-slate-50",
    borderColor: "border-slate-200",
    questions: [
      {
        id: "q1_1",
        text: "Are you using a cloud-first property management system?",
        options: [
          { label: "No", score: 0 },
          { label: "On-prem only", score: 1 },
          { label: "Partially cloud", score: 2 },
          { label: "Fully cloud", score: 3 },
          { label: "Cloud + mobile-first", score: 4 }
        ],
        hidden: true,
        autoPopulatedScore: 4
      },
      {
        id: "q1_2",
        text: "Does Re-Leased integrate with your accounting software?",
        options: [
          { label: "No", score: 0 },
          { label: "Manually", score: 1 },
          { label: "One-way sync", score: 2 },
          { label: "Two-way sync", score: 3 },
          { label: "Connected to my accounting system/Leveraging Trust Accounting", score: 4 }
        ]
      },
      {
        id: "q1_3",
        text: "Is your team using AI-powered tools today?",
        options: [
          { label: "Not at all", score: 0 },
          { label: "Exploring some tools", score: 1 },
          { label: "Few of the team using Credia", score: 2 },
          { label: "Everybody on the team is using Credia", score: 3 },
          { label: "AI is embedded in daily work", score: 4 }
        ]
      },
      {
        id: "q1_4",
        text: "Is there a single source of truth for property data?",
        options: [
          { label: "No", score: 0 },
          { label: "Several systems", score: 1 },
          { label: "One main system", score: 2 },
          { label: "Unified view", score: 3 },
          { label: "Unified + role-based access", score: 4 }
        ],
        conditional: {
          dependsOn: ["q1_1", "q1_2", "q1_3"],
          minAverageScore: 2
        }
      },
      {
        id: "q1_5",
        text: "Can your business scale without hiring immediately?",
        options: [
          { label: "No", score: 0 },
          { label: "Manual hiring needed", score: 1 },
          { label: "Scaling is slow", score: 2 },
          { label: "Partially scalable", score: 3 },
          { label: "Processes + tech enable scale", score: 4 }
        ],
        conditional: {
          dependsOn: ["q1_1", "q1_2", "q1_3"],
          minAverageScore: 2
        }
      }
    ]
  },
  {
    id: 2,
    name: "Lease & Tenant Management",
    description: "How effectively do you manage lease agreements and tenant relationships?",
    icon: "fas fa-file-contract",
    color: "bg-amber-500",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    questions: [
      {
        id: "q2_1",
        text: "How do you track critical lease dates?",
        options: [
          { label: "Paper/spreadsheets", score: 0 },
          { label: "Using Re-Leased + paper or spreadsheets", score: 1 },
          { label: "Using Re-Leased", score: 2 },
          { label: "Using Re-Leased With Notifications Setup", score: 3 },
          { label: "Re-Leased + AI reminders", score: 4 }
        ]
      },
      {
        id: "q2_2", 
        text: "Can you view all key clauses across all leases in one place?",
        options: [
          { label: "Not possible", score: 0 },
          { label: "Manually by document", score: 1 },
          { label: "Some clauses available", score: 2 },
          { label: "Fully visible in platform", score: 3 },
          { label: "AI-extracted & searchable", score: 4 }
        ]
      },
      {
        id: "q2_3",
        text: "How is your lease data updated and maintained?",
        options: [
          { label: "Manually, ad hoc", score: 0 },
          { label: "Semi-regularly", score: 1 },
          { label: "By team, no audit trail", score: 2 },
          { label: "Systemized process", score: 3 },
          { label: "AI-assisted updates & logs", score: 4 }
        ]
      },
      {
        id: "q2_4",
        text: "Do you have a custom tenancy schedule by lease?",
        options: [
          { label: "No", score: 0 },
          { label: "Partial", score: 1 },
          { label: "Yes, static", score: 2 },
          { label: "Yes, future term visibility", score: 3 },
          { label: "Fully custom + alerts", score: 4 }
        ]
      },
      {
        id: "q2_5",
        text: "How is lease-related tenant communication managed?",
        options: [
          { label: "Emails, no tracking", score: 0 },
          { label: "Central inbox", score: 1 },
          { label: "CRM-style tools", score: 2 },
          { label: "Fully integrated in Re-Leased", score: 3 },
          { label: "Integrated + AI summarization", score: 4 }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Property Operations",
    description: "How efficiently do you manage day-to-day property operations?",
    icon: "fas fa-tools",
    color: "bg-sky-600",
    bgColor: "bg-sky-50",
    borderColor: "border-sky-200",
    questions: [
      {
        id: "q3_1",
        text: "How do you manage property maintenance?",
        options: [
          { label: "Ad hoc/manual", score: 0 },
          { label: "Shared spreadsheet", score: 1 },
          { label: "Re-Leased", score: 2 },
          { label: "Re-Leased automation & scheduling", score: 3 },
          { label: "Re-Leased + Credia", score: 4 }
        ]
      },
      {
        id: "q3_2",
        text: "How are quotes and work orders handled?",
        options: [
          { label: "Email only", score: 0 },
          { label: "Template-based docs", score: 1 },
          { label: "Manually in Re-Leased", score: 2 },
          { label: "Auto-issued from Re-Leased", score: 3 },
          { label: "Re-Leased + Credia", score: 4 }
        ]
      },
      {
        id: "q3_3",
        text: "Can your team access property details and events remotely?",
        options: [
          { label: "No way to track", score: 0 },
          { label: "Manual notes", score: 1 },
          { label: "Cloud storage access", score: 2 },
          { label: "Web-based remote access", score: 3 },
          { label: "Dedicated mobile app", score: 4 }
        ],
        conditional: {
          dependsOn: ["q1_1"],
          minAverageScore: 1
        }
      },
      {
        id: "q3_4",
        text: "Do you track operational bottlenecks?",
        options: [
          { label: "No", score: 0 },
          { label: "Informally", score: 1 },
          { label: "Periodic team review", score: 2 },
          { label: "Dashboards or KPIs", score: 3 },
          { label: "Real-time metrics", score: 4 }
        ]
      },
      {
        id: "q3_5",
        text: "How do you log and track tenant requests?",
        options: [
          { label: "Manually via email", score: 0 },
          { label: "Spreadsheet logging", score: 1 },
          { label: "Helpdesk tool", score: 2 },
          { label: "Logged in Re-Leased", score: 3 },
          { label: "Self-serve tenant portal + automation", score: 4 }
        ]
      }
    ]
  },
  {
    id: 4,
    name: "Financial Operations",
    description: "How well do you manage financial processes and reporting?",
    icon: "fas fa-chart-line",
    color: "bg-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    questions: [
      {
        id: "q4_1",
        text: "How do you invoice tenants?",
        options: [
          { label: "Manually, one by one", score: 0 },
          { label: "Templates used", score: 1 },
          { label: "Batch invoicing", score: 2 },
          { label: "Auto-generated from events", score: 3 },
          { label: "Multi-channel automated + rules", score: 4 }
        ]
      },
      {
        id: "q4_2",
        text: "How do you manage arrears?",
        options: [
          { label: "Reactively", score: 0 },
          { label: "Monthly reports", score: 1 },
          { label: "Re-Leased Arrears Hub", score: 2 },
          { label: "Real-time alerts", score: 3 },
          { label: "Proactive + AI-prediction", score: 4 }
        ]
      },
      {
        id: "q4_3",
        text: "How do you manage accounting and financial reporting?",
        options: [
          { label: "Manual spreadsheets only", score: 0 },
          { label: "Basic accounting software", score: 1 },
          { label: "Cloud accounting platform", score: 2 },
          { label: "Re-Leased + Integrated Accounting", score: 3 },
          { label: "Re-Leased + Integrated Accounting + Real Time Reporting", score: 4 }
        ]
      },
      {
        id: "q4_4",
        text: "How are budgets and on-charges handled?",
        options: [
          { label: "Manually in Excel", score: 0 },
          { label: "Internal spreadsheet tools", score: 1 },
          { label: "Re-Leased budgeting tool", score: 2 },
          { label: "Budgets in Re-Leased", score: 3 },
          { label: "Budgets in Re-Leased with actual vs budgets reporting", score: 4 }
        ]
      },
      {
        id: "q4_5",
        text: "How do you record expenses?",
        options: [
          { label: "Manual entry", score: 0 },
          { label: "Scan and type", score: 1 },
          { label: "Upload to Re-Leased", score: 2 },
          { label: "Re-Leased + Credia Extract", score: 3 },
          { label: "Re-Leased + Credia Extract + Integrated Accounting", score: 4 }
        ]
      }
    ]
  },
  {
    id: 5,
    name: "Compliance & Governance",
    description: "How effectively do you manage compliance and governance requirements?",
    icon: "fas fa-shield-alt",
    color: "bg-emerald-600",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    questions: [
      {
        id: "q5_1",
        text: "How do you manage compliance documents per property?",
        options: [
          { label: "Hard copies/local files", score: 0 },
          { label: "Cloud folder", score: 1 },
          { label: "Centralised drive", score: 2 },
          { label: "Re-Leased-based document hub", score: 3 },
          { label: "Re-Leased w/ smart tagging + reminders", score: 4 }
        ]
      },
      {
        id: "q5_2",
        text: "Are compliance deadlines visible in one place?",
        options: [
          { label: "No", score: 0 },
          { label: "Per team", score: 1 },
          { label: "Spreadsheets", score: 2 },
          { label: "Portfolio dashboard", score: 3 },
          { label: "Compliance calendar w/ automation", score: 4 }
        ]
      },
      {
        id: "q5_3",
        text: "Is there an approval/audit trail for governance?",
        options: [
          { label: "None", score: 0 },
          { label: "Email approvals", score: 1 },
          { label: "Logs in separate system", score: 2 },
          { label: "Central system-based", score: 3 },
          { label: "System + role-based permissions", score: 4 }
        ]
      },
      {
        id: "q5_4",
        text: "How do you monitor property compliance?",
        options: [
          { label: "Not tracked", score: 0 },
          { label: "Manual checks", score: 1 },
          { label: "Re-Leased reminders", score: 2 },
          { label: "Compliance dashboard", score: 3 },
          { label: "AI-audited compliance alerts", score: 4 }
        ]
      },
      {
        id: "q5_5",
        text: "How secure is your property data?",
        options: [
          { label: "Local storage", score: 0 },
          { label: "Basic cloud", score: 1 },
          { label: "Cloud + MFA", score: 2 },
          { label: "Enterprise-level security", score: 3 },
          { label: "Security + privacy compliance alerts", score: 4 }
        ],
        hidden: true,
        autoPopulatedScore: 4
      }
    ]
  },
  {
    id: 6,
    name: "Stakeholder Relations",
    description: "How well do you manage relationships with landlords, investors, and team members?",
    icon: "fas fa-handshake",
    color: "bg-gray-700",
    bgColor: "bg-gray-50",
    borderColor: "border-gray-200",
    questions: [
      {
        id: "q6_1",
        text: "How do you update landlords/investors?",
        options: [
          { label: "Ad hoc", score: 0 },
          { label: "Monthly report", score: 1 },
          { label: "Manual dashboard", score: 2 },
          { label: "Live access via portal", score: 3 },
          { label: "Data-driven with alerts", score: 4 }
        ]
      },
      {
        id: "q6_2",
        text: "Do you collect stakeholder feedback?",
        options: [
          { label: "Never", score: 0 },
          { label: "Rarely", score: 1 },
          { label: "Occasionally", score: 2 },
          { label: "Regular surveys", score: 3 },
          { label: "Integrated NPS & sentiment tracking", score: 4 }
        ]
      },
      {
        id: "q6_3",
        text: "How do you support employee training?",
        options: [
          { label: "None", score: 0 },
          { label: "Ad hoc guides", score: 1 },
          { label: "Basic LMS", score: 2 },
          { label: "Structured onboarding", score: 3 },
          { label: "Ongoing training + real-time help", score: 4 }
        ]
      },
      {
        id: "q6_4",
        text: "How do you manage vendor relationships?",
        options: [
          { label: "Ad hoc contact", score: 0 },
          { label: "Basic contact list", score: 1 },
          { label: "Vendor database", score: 2 },
          { label: "CRM for vendors", score: 3 },
          { label: "Integrated vendor performance tracking", score: 4 }
        ]
      },
      {
        id: "q6_5",
        text: "How do you handle team communication and collaboration?",
        options: [
          { label: "Email only", score: 0 },
          { label: "Basic messaging", score: 1 },
          { label: "Team collaboration tools", score: 2 },
          { label: "Integrated workflow communication", score: 3 },
          { label: "AI-enhanced team coordination", score: 4 }
        ]
      }
    ]
  }
];

export const performanceTiers = {
  "Foundational": { min: 0, max: 49, color: "bg-red-500", bgColor: "bg-red-100", textColor: "text-red-800", borderColor: "border-red-200" },
  "Developing": { min: 50, max: 69, color: "bg-amber-500", bgColor: "bg-amber-100", textColor: "text-amber-800", borderColor: "border-amber-200" },
  "Proficient": { min: 70, max: 84, color: "bg-blue-500", bgColor: "bg-blue-100", textColor: "text-blue-800", borderColor: "border-blue-200" },
  "Leading": { min: 85, max: 100, color: "bg-green-500", bgColor: "bg-green-100", textColor: "text-green-800", borderColor: "border-green-200" }
};

export function getPerformanceTier(score: number): string {
  for (const [tier, range] of Object.entries(performanceTiers)) {
    if (score >= range.min && score <= range.max) {
      return tier;
    }
  }
  return "Foundational";
}

export function calculateSectionScore(answers: Record<string, number>, sectionId: number): number {
  const section = assessmentData.find(s => s.id === sectionId);
  if (!section) return 0;
  
  let totalScore = 0;
  let answeredQuestions = 0;
  
  section.questions.forEach(question => {
    // Skip numeric input questions from scoring
    if (question.isNumericInput) {
      return;
    }
    
    // Include all questions that have answers (including auto-populated hidden questions)
    if (answers[question.id] !== undefined) {
      totalScore += answers[question.id];
      answeredQuestions++;
    }
  });
  
  if (answeredQuestions === 0) return 0;
  
  // Convert to 0-100 scale (max score per question is 4, so max total is answeredQuestions * 4)
  return Math.round((totalScore / (answeredQuestions * 4)) * 100);
}

export function calculateOverallScore(sectionScores: number[]): number {
  if (sectionScores.length === 0) return 0;
  return Math.round(sectionScores.reduce((sum, score) => sum + score, 0) / sectionScores.length);
}

export function getRecommendations(sectionScores: number[]): Array<{section: string, score: number, tier: string, recommendations: string[]}> {
  const sectionsWithScores = assessmentData.map((section, index) => ({
    section: section.name,
    score: sectionScores[index] || 0,
    tier: getPerformanceTier(sectionScores[index] || 0),
    recommendations: getRecommendationsForSection(section.name, sectionScores[index] || 0)
  }));
  
  // Return all sections so components can choose how many to display
  return sectionsWithScores;
}

function getRecommendationsForSection(sectionName: string, score: number): string[] {
  const recommendations: Record<string, string[]> = {
    "Lease & Tenant Management": [
      "Implement automated lease date tracking system",
      "Centralize lease clause visibility and management",
      "Establish systematic lease data maintenance processes"
    ],
    "Property Operations": [
      "Deploy workflow automation for maintenance management",
      "Implement cloud-based remote access solutions",
      "Set up real-time operational bottleneck tracking"
    ],
    "Financial Operations": [
      "Automate invoice generation and processing",
      "Implement real-time arrears tracking and alerts",
      "Integrate accounting platform with property software"
    ],
    "Compliance & Governance": [
      "Implement centralized document management system",
      "Set up compliance deadline tracking and alerts",
      "Establish audit trails for all governance processes"
    ],
    "Stakeholder Relations": [
      "Implement landlord/investor portal for real-time updates",
      "Implement integrated communication hub",
      "Set up automated stakeholder reporting and updates"
    ],
    "Business Foundations": [
      "Migrate to cloud-first property management system",
      "Implement seamless tool integration across platforms",
      "Deploy AI-powered automation for scalable processes"
    ]
  };
  
  return recommendations[sectionName] || [];
}
