export type ProjectStatus = 'production-active' | 'in-development' | 'coming-soon';

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly width?: number;
  readonly height?: number;
}

export interface ProjectChallenge {
  readonly title: string;
  readonly description: string;
}

export interface PortfolioProject {
  readonly id: string;
  readonly title: string;
  readonly shortDescription: string;
  readonly description: string;
  readonly problem: string;
  readonly users: readonly string[];
  readonly role: string;
  readonly technologies: readonly string[];
  readonly architecture: readonly string[];
  readonly features: readonly string[];
  readonly image: ProjectImage | null;
  readonly repositoryUrl: string | null;
  readonly demoUrl: string | null;
  readonly status: ProjectStatus;
  readonly statusLabel: string;
  readonly statusDescription: string;
  readonly challenges: readonly ProjectChallenge[];
  readonly results: readonly string[];
  readonly featured: boolean;
  readonly comingSoon: boolean;
}

export interface ExperiencePeriod {
  readonly label: string;
  readonly duration: string;
  readonly start?: string;
  readonly end?: string;
}

export interface ExperienceMetric {
  readonly value: string;
  readonly label: string;
}

export interface Experience {
  readonly id: string;
  readonly organization: string;
  readonly role: string;
  readonly contractType: 'Stage';
  readonly period: ExperiencePeriod;
  readonly summary: string;
  readonly responsibilities: readonly string[];
  readonly results: readonly string[];
  readonly metrics: readonly ExperienceMetric[];
  readonly technologies: readonly string[];
}

export type SkillGroupId =
  'frontend' | 'backend' | 'databases' | 'testing-quality' | 'infrastructure-deployment' | 'tools';

export interface SkillGroup {
  readonly id: SkillGroupId;
  readonly title: string;
  readonly description: string;
  readonly skills: readonly string[];
}

export interface LearningSkill {
  readonly name: string;
  readonly focus: string;
}

export interface WorkPrinciple {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export interface Education {
  readonly degree: string;
  readonly institution: string;
  readonly graduationYear: number;
}

export interface SeoConfig {
  readonly title: string;
  readonly description: string;
  readonly locale: string;
}

export interface SiteConfig {
  readonly name: string;
  readonly role: string;
  readonly siteUrl: string;
  readonly githubUrl: string;
  readonly linkedinUrl: string;
  readonly email: string;
  readonly cvPath: string;
  readonly cvAvailable: boolean;
  readonly headline: string;
  readonly introduction: string;
  readonly about: readonly string[];
  readonly education: Education;
  readonly contactPrompt: string;
  readonly seo: SeoConfig;
}
