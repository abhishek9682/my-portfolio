export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  phone: string;
  phoneDisplay: string;
}

export interface ProfileData {
  fullName: string;
  displayName: string;
  initials: string;
  title: string;
  heroTitle: string;
  tagline: string;
  heroDescription: string;
  footerTagline: string;
  location: string;
  experienceSummary: string;
  primaryTechnologies: string[];
  /** Set to a public path (e.g. "/profile.jpg") to replace the initials avatar. */
  avatarImageUrl: string | null;
  socials: SocialLinks;
  siteUrl: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
  detail: string;
  icon: "briefcase" | "download" | "smartphone" | "radio" | "flame" | "layers";
}

export interface AboutData {
  heading: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface SkillItem {
  name: string;
  iconKey: string;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  accent: "blue" | "purple" | "cyan";
  note?: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location?: string;
  duration: string;
  current?: boolean;
  websiteUrl?: string;
  companyDescription?: string;
  technologies: string[];
  responsibilities: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  accent: "cyan" | "purple";
  achievement?: {
    value: string;
    label: string;
    attribution: string;
  };
  technologies: string[];
  description: string;
  keyFeatures: string[];
  contributions: string[];
  accuracyNote?: string;
  /** Set actual URLs only once verified; buttons remain hidden while null. */
  playStoreUrl: string | null;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  /** Replace with real screenshots under /public/projects/ when available. */
  previewImageUrl: string | null;
  mockupType: "laki-star" | "mint";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  technologies?: string[];
  /** Add verified certificate image path or URL when available. */
  imageUrl: string | null;
  /** Add verified credential URL when available. */
  credentialUrl: string | null;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  duration: string;
  score: string;
}

export interface ResumeConfig {
  filePath: string;
  fileName: string;
  /** Set a date string (e.g. "December 2026") only when the actual PDF is uploaded. */
  lastUpdated: string | null;
  /** Optional short note shown when the PDF file is not yet present in /public. */
  missingHint: string;
}

export interface ContactData {
  heading: string;
  description: string;
  /**
   * Optional HTTPS endpoint for a secure form backend (configured via
   * NEXT_PUBLIC_CONTACT_ENDPOINT). When empty, the form uses the mailto fallback.
   */
  availabilityLabel: string;
}

export interface NavItem {
  label: string;
  href: string;
}
