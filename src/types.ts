export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  gradient: string;
  githubUrl: string;
  liveUrl: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  achievements: string[];
  icon: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
