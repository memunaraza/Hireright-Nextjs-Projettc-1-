'use client';

import { Plug, MousePointerClick, Rocket } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/sections/section-heading';

const steps = [
  {
    icon: Plug,
    step: '01',
    title: 'Connect your data',
    description:
      'Link Stripe, Segment, Postgres, or any of 100+ sources in minutes. Lumina handles the sync automatically.',
  },
  {
    icon: MousePointerClick,
    step: '02',
    title: 'Build your dashboard',
    description:
      'Drag and drop metrics, funnels, and cohorts. No SQL, no engineers, no waiting on the data team.',
  },
  {
    icon: Rocket,
    step: '03',
    title: 'Ship with confidence',
    description:
      'Get AI-powered alerts when metrics move. Share dashboards with the whole team in one click.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-muted/30 py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-dots opacity-40" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title="From data to decisions in three steps"
          subtitle="Most teams are live in under 10 minutes. No implementation project, no consultants."
        />

        <div className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 120}>
              <div className="relative flex flex-col items-center text-center">
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-border bg-background shadow-lg">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-md shadow-primary/30">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full border border-border bg-background text-xs font-bold text-primary">
                    {s.step}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
