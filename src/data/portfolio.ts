import { PortfolioData } from "./types";
import {
  PERSONAL_INFO,
  METRICS_DATA,
  EDUCATION_DATA,
  LANGUAGES_DATA,
} from "./personal";
import { PERSONAL_PROJECTS } from "./projects";
import { EXPERIENCES_DATA } from "./experience";
import { SKILL_CATEGORIES } from "./skills";
import { SITE_TECH_STACK } from "./site-stack";

export type {
  Language,
  LocalizedString,
  LocalizedStringList,
  SkillIconName,
  PersonalProjectId,
  PersonalInfo,
  MetricItem,
  ProjectExperience,
  JobExperience,
  PersonalProject,
  SiteTechItem,
  SkillCategory,
  EducationInfo,
  LanguageProficiency,
  PortfolioData,
} from "./types";

export const PORTFOLIO_DATA = {
  personal: PERSONAL_INFO,
  metrics: METRICS_DATA,
  personalProjects: PERSONAL_PROJECTS,
  experiences: EXPERIENCES_DATA,
  skillCategories: SKILL_CATEGORIES,
  education: EDUCATION_DATA,
  languages: LANGUAGES_DATA,
  thisSiteTechStack: SITE_TECH_STACK,
} satisfies PortfolioData;
