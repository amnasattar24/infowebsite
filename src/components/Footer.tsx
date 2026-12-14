import { Code2, Github, Linkedin, Mail, Heart } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '@/data/personalInfo';

const SOCIAL_ICONS: Record<string, typeof Github> = {
  Github, Linkedin, Mail,
};

export function Footer() {
  const year = new Date().getFullYear();

  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <footer className="relative border-t border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-[#08080d]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-accent shadow-glow transition-transform group-hover:scale-110">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                {PERSONAL_INFO.name.split(' ').map((w) => w[0]).join('')}
                <span className="text-gradient">.dev</span>
              </span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              {PERSONAL_INFO.tagline}. Building elegant digital experiences with passion and precision.
            </p>
          </div>

          {/* Quick links */}
          <div className="md:col-span-1">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-gray-500 dark:text-gray-400 transition-colors hover:text-accent-600 dark:hover:text-accent-400"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-1">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gray-900 dark:text-white mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 transition-all hover:border-accent-400 hover:text-accent-500 dark:hover:text-accent-400 hover:shadow-glow"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 transition-all hover:border-accent-400 hover:text-accent-500 dark:hover:text-accent-400 hover:shadow-glow"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 transition-all hover:border-accent-400 hover:text-accent-500 dark:hover:text-accent-400 hover:shadow-glow"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="mt-4 inline-block text-sm text-gray-500 dark:text-gray-400 transition-colors hover:text-accent-600 dark:hover:text-accent-400"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-gray-200 dark:border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-gray-400 dark:text-gray-500">
            Built with <Heart className="h-3.5 w-3.5 text-error-400 fill-current" /> using React &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
