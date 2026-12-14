import { Layout, Smartphone, Palette, Cpu, GitBranch, PenTool, Code, Globe, Database, Layers, Brush, Figma } from 'lucide-react';
import { SKILL_CATEGORIES } from '@/data/skills';
import { Reveal } from './Reveal';

const ICONS: Record<string, typeof Layout> = {
  Layout, Smartphone, Palette, Cpu, GitBranch, PenTool, Code, Globe, Database, Layers, Brush, Figma,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 bg-gray-50 dark:bg-white/[0.015]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-500 dark:text-accent-400">
              02 — Skills
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
              What I Work With
            </h2>
            <p className="mt-4 text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              A versatile toolkit spanning web development, mobile apps, and creative design.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICONS[category.icon] ?? Code;
            return (
              <Reveal key={category.id} delay={idx * 120}>
                <div className="group h-full rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-8 shadow-card transition-all hover:border-accent-400/40 hover:shadow-card-hover hover:-translate-y-1.5">
                  {/* Icon + heading */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-accent shadow-glow transition-transform group-hover:scale-110">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                      {category.label}
                    </h3>
                  </div>

                  {/* Skill badges */}
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-gray-200 dark:border-white/10 bg-gray-50 dark:bg-white/5 px-3.5 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 transition-all hover:border-accent-400/50 hover:bg-accent-50 dark:hover:bg-accent-500/10 hover:text-accent-600 dark:hover:text-accent-400"
                      >
                        {skill}
                      </span>
                    ))}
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
