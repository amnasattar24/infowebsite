import { ArrowRight, Mail, Sparkles, Code2, Smartphone, Palette } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/personalInfo';

export function Hero() {
  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const roles = [
    { icon: Code2, label: 'Full-Stack Web Developer' },
    { icon: Smartphone, label: 'Flutter Developer' },
    { icon: Palette, label: 'Graphic Designer' },
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-grid-dark dark:bg-grid-dark bg-grid-light pt-16"
    >
      {/* Background video (silent, looping) */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="https://videos.pexels.com/video-files/7966582/7966582-hd_1920_1080_25fps.mp4"
        poster="https://static-videos.pexels.com/videos/7966582/pictures/preview-0.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-white/70 dark:bg-black/70 backdrop-blur-[2px]" />

      {/* Background gradient orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-accent-500/20 blur-3xl animate-pulse-slow" />
        <div className="absolute top-1/2 -right-24 h-[28rem] w-[28rem] rounded-full bg-violet-500/15 blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
        <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-accent-600/10 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-16 lg:py-24">
          {/* Left content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full border border-accent-300/30 dark:border-accent-400/20 bg-accent-50/50 dark:bg-accent-500/10 px-4 py-1.5 text-sm font-medium text-accent-700 dark:text-accent-300 backdrop-blur-sm animate-fade-in"
            >
              <Sparkles className="h-4 w-4" />
              Available for opportunities
            </div>

            {/* Headline */}
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-7xl animate-slide-up">
              Hi, I'm{' '}
              <span className="text-gradient">{PERSONAL_INFO.name}</span>
              <br />
              <span className="text-gray-700 dark:text-gray-300 text-3xl sm:text-4xl lg:text-5xl xl:text-6xl">
                I build things for the web
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mx-auto lg:mx-0 mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              {PERSONAL_INFO.tagline}. I create elegant, performant digital experiences — from interactive
              web apps to cross-platform mobile solutions and impactful visual designs.
            </p>

            {/* Role badges */}
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              {roles.map((role) => (
                <div
                  key={role.label}
                  className="flex items-center gap-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-700 dark:text-gray-300 backdrop-blur-sm transition-all hover:border-accent-400/50 hover:shadow-card"
                >
                  <role.icon className="h-4 w-4 text-accent-500" />
                  {role.label}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <button
                onClick={() => scrollToSection('projects')}
                className="group flex items-center gap-2 rounded-xl bg-gradient-accent px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-all hover:shadow-glow-lg hover:scale-[1.03] active:scale-[0.98]"
              >
                Explore Projects
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="group flex items-center gap-2 rounded-xl border-2 border-gray-300 dark:border-white/15 px-6 py-3.5 text-base font-semibold text-gray-700 dark:text-gray-200 transition-all hover:border-accent-400 hover:text-accent-600 dark:hover:text-accent-400"
              >
                <Mail className="h-5 w-5" />
                Get in Touch
              </button>
            </div>
          </div>

          {/* Right visual */}
          <div className="lg:col-span-5 hidden lg:flex justify-center animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative">
              {/* Main card */}
              <div className="relative w-80 h-96 rounded-3xl bg-gradient-accent-animated p-1 shadow-glow-lg animate-float">
                <div className="h-full w-full rounded-3xl bg-white/10 dark:bg-black/20 backdrop-blur-md flex flex-col items-center justify-center gap-6 p-8">
                  {/* Code icon */}
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-md">
                    <Code2 className="h-12 w-12 text-white" />
                  </div>
                  {/* Code snippet mockup */}
                  <div className="w-full rounded-xl bg-black/30 backdrop-blur-md p-4 font-mono text-xs text-white/80 leading-relaxed">
                    <div className="text-violet-300">const</div>
                    <div className="text-accent-200"> developer</div>
                    <div className="text-white/60"> = {'{'}</div>
                    <div className="pl-3 text-violet-300">skills: <span className="text-success-400">['web', 'flutter', 'design']</span>,</div>
                    <div className="pl-3 text-violet-300">passion: <span className="text-warning-400">'building'</span>,</div>
                    <div className="text-white/60">{'}'}</div>
                  </div>
                </div>
              </div>

              {/* Floating accent badges */}
              <div className="absolute -top-4 -right-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-[#11111a] shadow-card-hover animate-float" style={{ animationDelay: '1s' }}>
                <Smartphone className="h-7 w-7 text-accent-500" />
              </div>
              <div className="absolute -bottom-4 -left-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white dark:bg-[#11111a] shadow-card-hover animate-float" style={{ animationDelay: '2s' }}>
                <Palette className="h-7 w-7 text-violet-500" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 animate-fade-in" style={{ animationDelay: '0.6s' }}>
        <span className="text-xs font-medium text-gray-400 dark:text-gray-500">Scroll</span>
        <div className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-gray-300 dark:border-white/15 p-1">
          <div className="h-2 w-1 rounded-full bg-accent-500 animate-float" />
        </div>
      </div>
    </section>
  );
}
