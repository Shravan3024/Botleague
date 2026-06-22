export interface NavLink {
  label: string;
  href: string;
}

export interface Event {
  title: string;
  date: string;
  location: string;
  category: string;
}

export interface PastResult {
  title: string;
  description: string;
}

export interface JourneyStep {
  step: number;
  title: string;
  icon: string;
}

export interface BenefitBlock {
  number: string;
  heading: string;
  description: string;
}

export interface Category {
  icon: string;
  title: string;
  description: string;
}

export interface Discipline {
  title: string;
  image: string;
}

export interface Advantage {
  title: string;
  description: string;
}

export interface EcosystemForm {
  title: string;
  fields: string[];
}

export interface Sponsor {
  name: string;
  logo: string;
}
