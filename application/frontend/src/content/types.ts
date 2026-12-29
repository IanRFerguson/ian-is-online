export interface ExternalLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  location: string;
  /** Shown under the hero heading. */
  tagline: string;
  /** Short line under the tagline in the hero. */
  intro: string;
  /** Paragraphs for the About section. */
  about: string[];
  social: {
    github: string;
    linkedin: string;
    instagram: string;
  };
  mediumUrl: string;
}

export interface Role {
  title: string;
  start: string;
  /** Omit for a current role. */
  end?: string;
  highlights: string[];
}

export interface Company {
  name: string;
  location: string;
  logo: string;
  /** Most recent role first. */
  roles: Role[];
}

export interface FeaturedProject {
  name: string;
  /** One entry per paragraph. */
  description: string[];
  image: string;
  /** Short labels for the stack, e.g. "dbt", "BigQuery". */
  stack: string[];
  links: ExternalLink[];
}

export interface Project {
  name: string;
  description: string;
  links: ExternalLink[];
}
