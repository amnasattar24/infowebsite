import { Code2, Smartphone, Palette, Briefcase, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '@/data/experience';
import { Reveal } from './Reveal';

const ICONS: Record<string, typeof Code2> = {
  Code2, Smartphone, Palette, Briefcase,
};

export function Experience() {
  return (
    <section id="experience" className="relative py-24 lg:py-32 bg-gray-50 dark:bg-white/[0.015]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-500 dark:text-accent-400">
              04 — Experience
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
              Internships & Experience
            </h2>
            <p className="mt-4 text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Professional roles where I've applied my skills and grown as a developer and designer.
            </p>
          </div>
        </Reveal>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-500/0 via-accent-500/40 to-accent-500/0 md:-translate-x-1/2" />

          {EXPERIENCES.map((exp, idx) => {
            const Icon = ICONS[exp.icon] ?? Briefcase;
            const isLeft = idx % 2 === 0;
            return (
              <Reveal key={exp.id} delay={idx * 150}>
                <div className={`relative flex items-center mb-12 last:mb-0 ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Timeline dot */}
                  <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 z-10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-accent shadow-glow ring-4 ring-gray-50 dark:ring-[#0a0a0f]">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                  </div>

                  {/* Content card */}
                  <div className={`ml-20 md:ml-0 w-full md:w-[calc(50%-2.5rem)] ${isLeft ? 'md:pr-0 md:pl-0' : ''}`}>
                    <div className={`rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 shadow-card transition-all hover:border-accent-400/40 hover:shadow-card-hover ${isLeft ? 'md:mr-8' : 'md:ml-8'}`}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="rounded-full bg-accent-50 dark:bg-accent-500/10 px-3 py-0.5 text-xs font-semibold text-accent-600 dark:text-accent-400">
                          {exp.duration}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-accent-600 dark:text-accent-400">
                        {exp.company}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                        {exp.description}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success-500 dark:text-success-400" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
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
