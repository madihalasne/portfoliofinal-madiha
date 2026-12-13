export type PageRoute =
  | '/'
  | '/about'
  | '/skills'
  | '/skills/personal'
  | '/skills/design'
  | '/projects'
  | '/experience'
  | '/hobbies';

export type SkillsCategory = 'technical' | 'personal' | 'design';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'web' | 'design';
  categoryLabel: string;
  year: string;
  shortDesc: string;
  fullDesc: string;
  tools: string;
  route: PageRoute;
  image: string;
  accent: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  info: string;
  org: string;
  timeline: string;
  photo: string;
  left: string;
  top: string;
  width: string;
  height: string;
  ariaLabel: string;
}

export interface HobbyItem {
  name: string;
  img: string;
  x: string;
  y: string;
}

export interface EducationItem {
  title: string;
  meta: string;
}

export interface OrbitSkillItem {
  label: string;
  variant: 'green' | 'yellow';
  desktopPosClass: string;
  targetSkillsTab: SkillsCategory;
}
