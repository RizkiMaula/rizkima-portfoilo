export interface NavItem {
  label: string;
  /** Matches the id of a section on the home page. */
  sectionId: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  image: string;
  /** Background behind the screenshot, taken from the project's own design. */
  color: string;
  stack: string[];
  features: string[];
  demoUrl?: string;
  repoUrl: string;
  featured: boolean;
}

export interface TimelineItem {
  title: string;
  place: string;
  period: string;
  description: string;
}
