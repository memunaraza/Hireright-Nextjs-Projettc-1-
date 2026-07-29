'use client';

import { Reveal } from '@/components/reveal';

const logos = ['Vercel', 'Linear', 'Notion', 'Stripe', 'Figma', 'Loom', 'Ramp', 'Retool'];

export function Logos() {
  return (
    <section className="border-y border-border/60 bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Trusted by 4,000+ fast-growing teams
          </p>
        </Reveal>
        <div className="relative mt-8 overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 pr-12">
            {[...logos, ...logos].map((logo, i) => (
              <span
                key={i}
                className="text-xl font-semibold tracking-tight text-muted-foreground/60 transition-colors hover:text-foreground"
              >
                {logo}
              </span>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-muted/30 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-muted/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}
