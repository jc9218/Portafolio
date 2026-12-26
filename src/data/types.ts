export type Language = "es" | "en";

export interface LocalizedString {
  es: string;
  en: string;
}

export interface LocalizedStringList {
  es: string[];
  en: string[];
}

export type SkillIconName =
  | "Layout"
  | "Server"
  | "ShoppingBag"
  | "Cloud"
  | "Database"
  | "Award"
  | "Bot";

export type PersonalProjectId = "kom-trainer" | "polyva" | "multimodal-rag";

export interface PersonalInfo {
  name: string;
  title: LocalizedString;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  website: string;
  summary: LocalizedString;
}

export interface MetricItem {
  value: string | LocalizedString;
  label: LocalizedString;
  detail: LocalizedString;
}

export interface ProjectExperience {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  highlights: LocalizedStringList;
  technologies: string[];
}

export interface JobExperience {
  id: string;
  company: string;
  role: LocalizedString;
  period: LocalizedString;
  location: LocalizedString | string;
  isCurrent?: boolean;
  summary: LocalizedString;
  projects: ProjectExperience[];
  technologies: string[];
}

export interface PersonalProject {
  id: PersonalProjectId;
  name: string;
  badge: LocalizedString;
  tagline: LocalizedString;
  utility: LocalizedString;
  description: LocalizedString;
  features: LocalizedStringList;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPrivateRepo?: boolean;
}

export interface SiteTechItem {
  name: string | LocalizedString;
  category: LocalizedString;
  description: LocalizedString;
  badge: string;
}

export interface SkillCategory {
  title: LocalizedString;
  iconName: SkillIconName;
  skills: string[];
}

export interface EducationInfo {
  degree: LocalizedString;
  institution: string;
  year: string;
  location: string;
}

export interface LanguageProficiency {
  name: LocalizedString;
  level: LocalizedString;
  detail: LocalizedString;
  proficiencyPercent: number;
}

export interface PortfolioData {
  personal: PersonalInfo;
  metrics: MetricItem[];
  personalProjects: PersonalProject[];
  experiences: JobExperience[];
  skillCategories: SkillCategory[];
  education: EducationInfo;
  languages: LanguageProficiency[];
  thisSiteTechStack: SiteTechItem[];
}
