import type { Experience } from '../types';

export const EXPERIENCES: Experience[] = [
  {
    id: 'fullstack-internship',
    role: 'Full-Stack Web Development Intern',
    company: 'Tech Company',
    duration: '2024 — Present',
    description:
      'Working on full-stack web applications using React, TypeScript, and Node.js. Gaining hands-on experience with modern development workflows and best practices.',
    achievements: [
      'Developed and deployed responsive web applications with React and TypeScript',
      'Collaborated with cross-functional teams on feature development and bug fixes',
      'Implemented RESTful API integrations and optimized application performance',
    ],
    icon: 'Code2',
  },
  {
    id: 'flutter-internship',
    role: 'Flutter App Development Intern',
    company: 'Mobile Studio',
    duration: '2023 — 2024',
    description:
      'Built cross-platform mobile applications with Flutter and Dart. Focused on clean architecture, responsive UI, and seamless user experiences across iOS and Android.',
    achievements: [
      'Developed cross-platform mobile apps with Flutter and Dart',
      'Implemented responsive UI designs and smooth animations',
      'Integrated REST APIs and local storage solutions for offline functionality',
    ],
    icon: 'Smartphone',
  },
  {
    id: 'graphic-design-internship',
    role: 'Graphic Design Intern',
    company: 'Creative Agency',
    duration: '2023',
    description:
      'Created visual content for digital platforms including social media graphics, brand identities, and marketing materials. Developed a strong portfolio of creative work.',
    achievements: [
      'Designed brand identities and visual assets for multiple clients',
      'Created social media graphics and marketing collateral',
      'Collaborated with marketing teams to deliver impactful visual campaigns',
    ],
    icon: 'Palette',
  },
];
