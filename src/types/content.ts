import type { ImageMetadata } from 'astro';

export interface ExternalLink {
  readonly label: string;
  readonly href: `https://${string}`;
}

export interface SiteConfig {
  readonly name: string;
  readonly role: string;
  readonly region: string;
  readonly siteUrl: `https://${string}`;
  readonly email: string;
  readonly githubUrl: `https://${string}`;
  readonly linkedinUrl: `https://${string}`;
  readonly cvPath: `/${string}.pdf`;
  readonly lede: string;
  readonly about: readonly string[];
  readonly seo: { readonly title: string; readonly description: string };
}

/** Identité visuelle propre à un projet, appliquée uniquement dans son dossier. */
export type ProjectTheme = 'cocottes' | 'samhain';

export interface ProjectStatus {
  /** Forme courte, ex. « En production ». */
  readonly label: string;
  /** Précision datée et vérifiable, ex. « depuis juillet 2026 ». */
  readonly detail: string;
  /** Vrai si le projet est toujours en service. */
  readonly ongoing: boolean;
}

export interface Fact {
  readonly term: string;
  readonly detail: string;
}

export interface Challenge {
  /** Intertitre lisible seul, formulé comme une contrainte. */
  readonly thesis: string;
  readonly problem: string;
  readonly solution: string;
}

export interface ArchitectureLayer {
  readonly name: string;
  readonly items: readonly string[];
}

export interface ToolInContext {
  readonly name: string;
  readonly use: string;
}

export interface ProjectImage {
  readonly src: ImageMetadata;
  readonly alt: string;
  readonly caption: string;
}

export interface CaseStudy {
  readonly slug: string;
  readonly title: string;
  readonly theme: ProjectTheme;
  /** Une phrase qui dit ce qu'est le produit. */
  readonly tagline: string;
  readonly seoDescription: string;
  readonly status: ProjectStatus;
  readonly period: string;
  readonly role: string;
  readonly links: readonly ExternalLink[];
  /** Lecture rapide : trois faits vérifiables. */
  readonly keyFacts: readonly [Fact, Fact, Fact];
  readonly summary: string;
  readonly context: readonly string[];
  readonly built: readonly string[];
  readonly architecture: {
    readonly intro: string;
    readonly layers: readonly ArchitectureLayer[];
    readonly note: string;
  };
  readonly challenges: readonly Challenge[];
  readonly results: readonly string[];
  readonly tools: readonly ToolInContext[];
  readonly cover: ProjectImage | null;
  readonly gallery: readonly ProjectImage[];
}

export interface SideProject {
  readonly title: string;
  readonly description: string;
  readonly status: string;
  readonly stack: readonly string[];
  readonly repositoryUrl: `https://${string}`;
}

export interface Experience {
  readonly id: string;
  readonly organization: string;
  readonly role: string;
  readonly year: number;
  readonly period: string;
  readonly summary: string;
  readonly work: readonly string[];
  readonly context: string;
  readonly stack: readonly string[];
}

export interface SkillDomain {
  readonly name: string;
  readonly description: string;
  readonly tools: readonly string[];
  /** Où ces outils ont servi concrètement. */
  readonly provenIn: readonly { readonly label: string; readonly href: string }[];
}
