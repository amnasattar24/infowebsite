import { useState, type FormEvent } from 'react';
import { Mail, Github, Linkedin, Send, User, MessageSquare, CheckCircle2, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '@/data/personalInfo';
import { Reveal } from './Reveal';

const SOCIAL_ICONS: Record<string, typeof Mail> = {
  Github, Linkedin, Mail,
};

type FormState = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof FormState, string>>;
type Status = 'idle' | 'success' | 'error';

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  function validate(): boolean {
    const newErrors: Errors = {};
    if (!form.name.trim()) newErrors.name = 'Please enter your name';
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!form.message.trim()) {
      newErrors.message = 'Please enter a message';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message should be at least 10 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    // Simulated submission — replace with real backend later
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  }

  function updateField(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-sm font-semibold uppercase tracking-widest text-accent-500 dark:text-accent-400">
              05 — Contact
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl lg:text-5xl">
              Get in Touch
            </h2>
            <p className="mt-4 text-base text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Have a project in mind or just want to say hello? I'd love to hear from you.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <Reveal className="lg:col-span-3" delay={100}>
            <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-8 shadow-card">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your name"
                      className={`w-full rounded-xl border bg-gray-50 dark:bg-white/5 py-3 pl-10 pr-4 text-sm text-gray-900 dark:text-white outline-none transition-colors ${
                        errors.name
                          ? 'border-error-400 focus:border-error-500 focus:ring-2 focus:ring-error-500/20'
                          : 'border-gray-200 dark:border-white/10 focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20'
                      }`}
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-error-500 dark:text-error-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="your.email@example.com"
                      className={`w-full rounded-xl border bg-gray-50 dark:bg-white/5 py-3 pl-10 pr-4 text-sm text-gray-900 dark:text-white outline-none transition-colors ${
                        errors.email
                          ? 'border-error-400 focus:border-error-500 focus:ring-2 focus:ring-error-500/20'
                          : 'border-gray-200 dark:border-white/10 focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-error-500 dark:text-error-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Message
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Tell me about your project..."
                      className={`w-full rounded-xl border bg-gray-50 dark:bg-white/5 py-3 pl-10 pr-4 text-sm text-gray-900 dark:text-white outline-none transition-colors resize-none ${
                        errors.message
                          ? 'border-error-400 focus:border-error-500 focus:ring-2 focus:ring-error-500/20'
                          : 'border-gray-200 dark:border-white/10 focus:border-accent-400 focus:ring-2 focus:ring-accent-500/20'
                      }`}
                    />
                  </div>
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-error-500 dark:text-error-400">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-accent px-6 py-3.5 text-base font-semibold text-white shadow-glow transition-all hover:shadow-glow-lg hover:scale-[1.01] active:scale-[0.99]"
                >
                  Send Message
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                {/* Status */}
                {status === 'success' && (
                  <div className="flex items-center gap-2 rounded-xl bg-success-50 dark:bg-success-500/10 px-4 py-3 text-sm text-success-600 dark:text-success-400 animate-fade-in">
                    <CheckCircle2 className="h-5 w-5" />
                    Message sent! I'll get back to you soon.
                  </div>
                )}
              </form>
            </div>
          </Reveal>

          {/* Social links */}
          <Reveal className="lg:col-span-2" delay={200}>
            <div className="flex h-full flex-col gap-4">
              {/* Direct email card */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 shadow-card transition-all hover:border-accent-400/40 hover:shadow-card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-accent shadow-glow">
                  <Mail className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-400 dark:text-gray-500">Email me directly</p>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>

              {/* Social links */}
              {SOCIAL_LINKS.map((link) => {
                const Icon = SOCIAL_ICONS[link.icon] ?? Mail;
                return (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/[0.03] p-6 shadow-card transition-all hover:border-accent-400/40 hover:shadow-card-hover flex-1"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-300 transition-colors group-hover:bg-gradient-accent group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-gray-400 dark:text-gray-500">Connect on</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">
                        {link.label}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
