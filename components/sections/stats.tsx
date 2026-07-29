'use client';

import { Reveal } from '@/components/reveal';

const stats = [
  { value: '4,000+', label: 'Teams onboarded' },
  { value: '2.1B', label: 'Events processed daily' },
  { value: '99.99%', label: 'Uptime SLA' },
  { value: '4.9/5', label: 'Average rating' },
];

export function Stats() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-border/70 bg-gradient-to-br from-primary/5 via-card to-accent/5 p-10 sm:p-14">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 100}>
                <div className="text-center">
                  <p className="bg-gradient-to-r from-primary to-accent bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
                    {s.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
