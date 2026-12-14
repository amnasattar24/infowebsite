import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe Game',
    description:
      'An interactive browser-based game with smart turn-based logic, win detection, and a clean, responsive UI. Built with React and modern state management for smooth gameplay.',
    tags: ['React', 'JavaScript', 'Game Logic', 'UI/UX'],
    icon: 'Gamepad2',
    gradient: 'from-accent-500 to-violet-500',
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors Game',
    description:
      'A fun, logic-based web app with animated choices, score tracking, and an AI opponent. Features smooth animations and an engaging user experience across all devices.',
    tags: ['React', 'JavaScript', 'Animations', 'Game Logic'],
    icon: 'Hand',
    gradient: 'from-violet-500 to-accent-400',
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'currency-exchange',
    title: 'Currency Exchange App',
    description:
      'A real-time currency conversion app with live exchange rates, multi-currency support, and an intuitive conversion UI. Features instant calculations and a responsive design.',
    tags: ['React', 'API Integration', 'TypeScript', 'Real-time'],
    icon: 'ArrowLeftRight',
    gradient: 'from-accent-600 to-violet-600',
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'graphics-portfolio',
    title: 'Graphics Designing Portfolio',
    description:
      'A curated showcase of creative branding and design works including logos, social media graphics, and visual identities. Demonstrates a strong eye for color, typography, and composition.',
    tags: ['Canva', 'Branding', 'Logo Design', 'Visual Identity'],
    icon: 'Palette',
    gradient: 'from-violet-600 to-accent-500',
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Full-stack web solutions and landing pages built with modern frameworks. Includes responsive layouts, SEO optimization, and performance-focused architecture for production-ready sites.',
    tags: ['React', 'Tailwind CSS', 'Full-Stack', 'Responsive'],
    icon: 'Globe',
    gradient: 'from-accent-500 to-violet-600',
    githubUrl: 'https://github.com/',
    liveUrl: '#',
  },
];
