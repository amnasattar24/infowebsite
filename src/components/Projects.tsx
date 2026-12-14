import { Github, ExternalLink, ArrowUpRight, Gamepad2, Hand, ArrowLeftRight, Palette, Globe } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { Reveal } from './Reveal';

const ICONS: Record<string, typeof Gamepad2> = {
  Gamepad2, Hand, ArrowLeftRight, Palette, Globe,
};

export function Projects() {
  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-500 dark:text-accent-400">
              03 — Projects
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
              Featured Work
            </h2>
            <p className="mt-4 text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              A selection of projects spanning web apps, games, and creative design work.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => {
            const Icon = ICONS[project.icon] ?? Gamepad2;
            return (
              <Reveal key={project.id} delay={(idx % 3) * 120}>
                <div className="group h-full flex flex-col rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] overflow-hidden shadow-card transition-all hover:border-accent-400/40 hover:shadow-card-hover hover:-translate-y-2">
                  {/* Card header with gradient */}
                  <div className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 bg-grid-dark opacity-30" />
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/15 blur-2xl" />
                    <div className="absolute -left-8 -bottom-8 h-20 w-20 rounded-full bg-white/10 blur-xl" />
                    <Icon className="relative h-16 w-16 text-white drop-shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white transition-colors group-hover:text-accent-600 dark:group-hover:text-accent-400">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400 flex-1">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-gray-100 dark:bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-600 dark:text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-5 flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-white/5">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors hover:text-accent-600 dark:hover:text-accent-400"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                      <span className="text-gray-300 dark:text-white/10">|</span>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm font-medium text-gray-600 dark:text-gray-400 transition-colors hover:text-accent-600 dark:hover:text-accent-400"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                      <span className="ml-auto flex items-center gap-1 text-sm font-medium text-accent-500 opacity-0 transition-opacity group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
