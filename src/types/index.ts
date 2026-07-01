export interface NavLink {
  id: string;
  label: string;
}

export interface Statistic {
  label: string;
  value: number;
  suffix?: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Achievement {
  title: string;
  subtitle: string;
  description: string;
}

export interface LeadershipRole {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface Certification {
  title: string;
  issuer: string;
  detail: string;
}

export interface ProfileCard {
  name: string;
  solved: string;
  rank: string;
  badge?: string;
  url: string;
  extra?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  score: string;
  period: string;
}

export interface Internship {
  company: string;
  location: string;
  duration: string;
  highlights: string[];
}

export interface ContactItem {
  label: string;
  value: string;
  href: string;
}

export interface ResumeSummary {
  title: string;
  description: string;
  statistics: Statistic[];
}
