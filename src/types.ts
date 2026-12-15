export type SeniorityLevel = "Entry-Level" | "Junior / Associate" | "Associate" | "Mid-Level";

export type IndustrySector = 
  | "Fintech & Payments"
  | "SaaS & Enterprise"
  | "E-Commerce & Digital Products"
  | "Cloud & Platform Infrastructure"
  | "Retail Analytics & Supply Chain"
  | "AI & Intelligent Automation"
  | "Telecom & Enterprise Infrastructure"
  | "Cybersecurity & Banking Tech"
  | "Consumer Tech & On-Demand Delivery"
  | "Healthcare Tech & Quality Assurance";

export type SpecializationCategory =
  | "Backend Engineering"
  | "Frontend & Modern Web"
  | "Full Stack Engineering"
  | "DevOps & Cloud"
  | "Data Engineering & Analytics"
  | "AI & Generative AI"
  | "Site Reliability & Systems (SRE)"
  | "Cybersecurity & AppSec"
  | "Mobile & Cross-Platform"
  | "QA Automation & SDET";

export interface PersonalInfo {
  name: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin?: string;
  portfolio?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyType?: string;
  location: string;
  period: string;
  isPartTime?: boolean;
  bullets: string[];
  techStack?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  role?: string;
  timeframe?: string;
  link?: string;
  description: string;
  bullets: string[];
  techUsed: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  relevantCoursework: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date?: string;
}

export interface AtsMetricItem {
  category: string;
  score: number; // 0-100
  maxScore: number;
  status: "excellent" | "good" | "needs_improvement";
  feedback: string;
}

export interface AtsEvaluation {
  overallScore: number; // 0-100
  ratingTier: "ATS Ready (Elite)" | "ATS Qualified" | "Needs Optimization";
  keywordMatchScore: number;
  quantifiableMetricsScore: number;
  actionVerbScore: number;
  layoutComplianceScore: number;
  categoryBreakdown: AtsMetricItem[];
  detectedKeywords: string[];
  recommendedKeywords: string[];
  strengths: string[];
  actionableImprovements: {
    id: string;
    section: string;
    issue: string;
    suggestion: string;
    suggestedFix?: string;
  }[];
}

export interface ResumeData {
  id: string;
  slug: string;
  title: string;
  targetRole: string;
  specialization: SpecializationCategory;
  industrySector: IndustrySector;
  seniority: SeniorityLevel;
  primaryStack: string[];
  colorTheme: string;
  badge: string;
  summary: string;
  personalInfo: PersonalInfo;
  skills: {
    languages: string[];
    frameworks: string[];
    databases: string[];
    cloudDevops: string[];
    toolsAndMethodologies: string[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  coreCompetencies: string[];
  languages: string[];
  atsEvaluation: AtsEvaluation;
}

export interface CoverLetterTemplate {
  id: string;
  resumeId: string;
  roleTitle: string;
  industrySector: IndustrySector;
  greeting: string;
  paragraphs: string[];
  signOff: string;
  senderName: string;
  senderContact: string;
}

export interface InterviewTechnicalQuestion {
  id: string;
  question: string;
  category: "Coding & Logic" | "System Design" | "Core Fundamentals" | "Framework Deep Dive";
  difficulty: "Fundamental" | "Intermediate" | "Advanced";
  conciseAnswer: string;
  deepExplanation: string;
  keyKeywords: string[];
  codeSnippet?: string;
}

export interface InterviewBehavioralQuestion {
  id: string;
  question: string;
  competency: string;
  starStory: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  interviewerInsight: string;
}

export interface InterviewPrepData {
  resumeId: string;
  specialization: SpecializationCategory;
  targetRole: string;
  quickReviewCheatSheet: string[];
  architectureDeepDive: {
    topic: string;
    summary: string;
    steps: string[];
    tradeoffs: string[];
  };
  technicalQuestions: InterviewTechnicalQuestion[];
  behavioralQuestions: InterviewBehavioralQuestion[];
  interviewerGreenFlags: string[];
  questionsToAskInterviewer: string[];
}

export type ResumeLayoutStyle = "ats-classic" | "technical-modern" | "silicon-valley" | "executive-serif";
