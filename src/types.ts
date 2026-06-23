export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  longDescription: string;
  category: string;
  tags: string[];
  techUsed: string[];
  metrics: { label: string; value: string }[];
  role: string;
  highlights: string[];
  year: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface SkillItem {
  name: string;
  category: 'frontend' | 'backend-ready' | 'animations';
  level: number; // 0-100 percentage
  years?: number;
  icon: string;
  note?: string;
}

export interface SkillCategory {
  id: 'frontend' | 'backend-ready' | 'animations';
  title: string;
  description: string;
  accentColor: string;
  skills: SkillItem[];
}

export interface InquiryLead {
  name: string;
  email: string;
  company?: string;
  budget: 'small' | 'medium' | 'large' | 'enterprise';
  projectType: string;
  message: string;
}
