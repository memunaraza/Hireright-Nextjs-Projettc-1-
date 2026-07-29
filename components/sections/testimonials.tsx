'use client';

import { Star } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/sections/section-heading';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const testimonials = [
  {
    quote:
      'Lumina replaced three tools and a part-time analyst. Our team finally trusts the numbers we ship by.',
    name: 'Sarah Chen',
    role: 'VP Product, Northwind',
    initials: 'SC',
  },
  {
    quote:
      'We caught a retention dip the same day it started. The AI alerts paid for the whole year in one week.',
    name: 'Marcus Lee',
    role: 'Founder, Driftwave',
    initials: 'ML',
  },
  {
    quote:
      'Setup took eight minutes. Eight. Our previous analytics stack took a quarter to roll out.',
    name: 'Priya Nair',
    role: 'Head of Growth, Cobalt',
    initials: 'PN',
  },
  {
    quote:
      'The dashboards are genuinely beautiful. Stakeholders actually open them now instead of asking me for slides.',
    name: 'Tom Alvarez',
    role: 'Data Lead, Helio',
    initials: 'TA',
  },
  {
    quote:
      'Cohort analysis used to mean a ticket and a wait. Now it is two clicks. This is how analytics should feel.',
    name: 'Elena Brooks',
    role: 'PM, Vantage',
    initials: 'EB',
  },
  {
    quote:
      'We moved off three dashboards tools onto Lumina and cut our analytics spend by 60%. No regrets.',
    name: 'David Okafor',
    role: 'COO, Mosaic',
    initials: 'DO',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by product teams everywhere"
          subtitle="From seed-stage startups to public companies — teams rely on Lumina to ship smarter."
        />

        <div className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 100} className="break-inside-avoid">
              <figure className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-border">
                    <AvatarFallback className="bg-gradient-to-br from-primary/15 to-accent/15 text-xs font-semibold text-primary">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
