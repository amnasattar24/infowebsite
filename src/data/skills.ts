import type { SkillCategory } from '../types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    icon: 'Layout',
    skills: ['React', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    id: 'mobile',
    label: 'Mobile & Tools',
    icon: 'Smartphone',
    skills: ['Flutter', 'Dart', 'Git', 'VS Code', 'Android Studio'],
  },
  {
    id: 'design',
    label: 'Design & Creative',
    icon: 'Palette',
    skills: ['Graphics Designing', 'Canva', 'UI/UX Design', 'Figma', 'Branding'],
  },
];
