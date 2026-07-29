'use client';

import { LineChart, Zap, ShieldCheck, Layers, GitBranch, Globe } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/sections/section-heading';

const features = [
  {
    icon: LineChart,
    title: 'Real-time dashboards',
    description:
      'Visualize revenue, retention, and activation the moment data lands. Build charts in clicks, not queries.',
  },
  {
    icon: Zap,
    title: 'AI insights',
    description:
      'Lumina surfaces anomalies and opportunities automatically — so you act before metrics slip.',
  },
  {
    icon: Layers,
    title: 'No-code funnels',
    description:
      'Drag-and-drop steps to map the full user journey. Spot exactly where users drop off.',
  },
  {
    icon: GitBranch,
    title: 'Cohort analysis',
    description:
      'Group users by behavior or signup date and watch retention evolve across cohorts.',
  },
  {
    icon: ShieldCheck,
    title: 'SOC 2 secure',
    description:
      'Enterprise-grade encryption, SSO, and audit logs. Your data never leaves your region.',
  },
  {
    icon: Globe,
    title: '100+ integrations',
    description:
      'Connect Segment, Stripe, Postgres, and more in minutes. Sync stays live, no pipelines to manage.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to understand your product"
          subtitle="A complete analytics toolkit designed for product teams who move fast and ship often."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/5 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-accent/15 text-primary ring-1 ring-primary/20">
                    <f.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
