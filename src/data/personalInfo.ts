import type { SocialLink } from '../types';

export const PERSONAL_INFO = {
  name: 'Your Name',
  tagline: 'Full-Stack Web Developer, Flutter Developer & Graphic Designer',
  email: 'your.email@example.com',
  resumeUrl: '#',
  bio: `I'm a versatile developer and designer with a BS and MPhil in Mathematics, bringing an analytical mindset to every line of code and pixel of design. My journey blends the logic of mathematics with the creativity of modern web and app development.

From building interactive web applications to crafting cross-platform Flutter apps and creating compelling visual designs, I thrive at the intersection of technology and art. I believe great software should be both functional and beautiful — and I bring that philosophy to every project I touch.

Whether it's architecting a full-stack solution, polishing a mobile UI, or designing a brand identity, I'm passionate about delivering work that exceeds expectations.`,
  highlights: [
    { label: 'BS & MPhil in Mathematics', detail: 'Strong analytical foundation' },
    { label: 'Full-Stack Development', detail: 'React, TypeScript, Node.js' },
    { label: 'Flutter App Development', detail: 'Cross-platform mobile apps' },
    { label: 'Graphic Design', detail: 'Branding & UI/UX design' },
  ],
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/', icon: 'Github' },
  { label: 'LinkedIn', url: 'https://linkedin.com/', icon: 'Linkedin' },
  { label: 'Email', url: 'mailto:your.email@example.com', icon: 'Mail' },
];

export const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];
