export interface ProfileData {
  name: string;
  title: string;
  tagline: string;
  university: string;
  degree: string;
  specialisation: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  kaggle: string;
  bio: string;
  aboutDetails: string[];
  avatarUrl: string;
  resumeDownloadUrl?: string;
  customResumeUrl?: string;
  customResumeName?: string;
  customResumeType?: string;
  stats: {
    label: string;
    value: string;
    subtext?: string;
  }[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  description: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  badge?: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string; // 'Internship' | 'Research' | 'Academic'
  description: string;
  achievements: string[];
  techStack: string[];
}

export interface SkillCategory {
  category: string;
  description: string;
  skills: {
    name: string;
    level: number; // 1-100
    icon?: string;
    tag: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  metrics: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  proofImageUrl?: string;
  proofTitle?: string;
  featured: boolean;
  image: string;
  architectureDetails: string[];
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}
