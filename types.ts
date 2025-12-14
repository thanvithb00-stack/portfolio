import { LucideIcon } from 'lucide-react';

export interface SkillItem {
  name: string;
  icon: LucideIcon;
  level?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  details: string;
  year?: string;
}
