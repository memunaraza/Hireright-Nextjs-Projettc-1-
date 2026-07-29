'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/sections/section-heading';

const faqs = [
  {
    q: 'Do I need a credit card to start the free trial?',
    a: 'No. You can start the 14-day Growth trial with just an email — no card required. We will remind you before the trial ends, and you only enter billing details if you decide to continue.',
  },
  {
    q: 'How does event pricing work?',
    a: 'You are billed based on the number of events you ingest each month, not the number of users. Unused events do not roll over, but you can upgrade or downgrade your tier at any time and we prorate the difference.',
  },
  {
    q: 'Can I bring my own data warehouse?',
    a: 'Yes. Lumina connects directly to Snowflake, BigQuery, Redshift, and Postgres. You can keep your data in your warehouse and query it live, or sync a subset into Lumina for faster dashboards.',
  },
  {
    q: 'Is my data secure?',
    a: 'Lumina is SOC 2 Type II certified. All data is encrypted in transit and at rest, we support SSO/SAML on Enterprise, and you can choose your data residency region. We never sell or share your data.',
  },
  {
    q: 'What happens when I hit my event limit?',
    a: 'We will alert you at 80% and 100% of your limit. Data keeps flowing — we never drop events — and you can upgrade tiers in one click. If you stay over for a full cycle, we recommend the next tier.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Yes, cancellation takes one click from your billing settings. You keep access until the end of your billing period, and you can export all of your dashboards and data before your account is closed.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently asked questions"
          subtitle="Everything you need to know about Lumina. Can’t find an answer? Reach out to our team."
        />
        <Reveal className="mt-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl border border-border/70 bg-card px-5 shadow-sm data-[state=open]:border-primary/40 data-[state=open]:shadow-md [&:not(:first-child)]:mt-3"
              >
                <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
