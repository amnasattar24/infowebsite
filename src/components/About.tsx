import { GraduationCap, Code2, Smartphone, Palette, CheckCircle2, User } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/personalInfo';
import { Reveal } from './Reveal';

const HIGHLIGHT_ICONS = [GraduationCap, Code2, Smartphone, Palette];

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-500 dark:text-accent-400">
              01 — About Me
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
              Who I Am
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio */}
          <Reveal className="lg:col-span-7" delay={100}>
            <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-8 lg:p-10 shadow-card">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-accent shadow-glow">
                  <User className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {PERSONAL_INFO.tagline}
                  </p>
                </div>
              </div>

              {PERSONAL_INFO.bio.split('\n\n').map((paragraph, i) => (
                <p key={i} className="text-base leading-relaxed text-gray-600 dark:text-gray-400 mb-4 last:mb-0">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>

          {/* Highlights grid */}
          <Reveal className="lg:col-span-5" delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERSONAL_INFO.highlights.map((highlight, i) => {
                const Icon = HIGHLIGHT_ICONS[i] ?? CheckCircle2;
                return (
                  <div
                    key={i}
                    className="group rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 transition-all hover:border-accent-400/50 hover:shadow-card-hover hover:-translate-y-1"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-500/10 text-accent-500 dark:text-accent-400 transition-colors group-hover:bg-gradient-accent group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 font-semibold text-gray-900 dark:text-white">
                      {highlight.label}
                    </h4>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                      {highlight.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
