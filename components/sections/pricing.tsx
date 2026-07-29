'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Reveal } from '@/components/reveal';
import { SectionHeading } from '@/components/sections/section-heading';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

const plans = [
  {
    name: 'Starter',
    monthly: 0,
    yearly: 0,
    description: 'For side projects and evaluating Lumina.',
    cta: 'Start free',
    highlighted: false,
    features: [
      '1 workspace',
      'Up to 10k events / mo',
      '3 dashboards',
      '7-day data retention',
      'Community support',
    ],
  },
  {
    name: 'Growth',
    monthly: 49,
    yearly: 39,
    description: 'For startups getting serious about growth.',
    cta: 'Start 14-day trial',
    highlighted: true,
    features: [
      '5 workspaces',
      'Up to 5M events / mo',
      'Unlimited dashboards',
      '12-month retention',
      'AI insights & alerts',
      '100+ integrations',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    monthly: null,
    yearly: null,
    description: 'For teams with advanced security and scale needs.',
    cta: 'Talk to sales',
    highlighted: false,
    features: [
      'Unlimited workspaces',
      'Custom event volume',
      'SSO / SAML & SCIM',
      'Audit logs & SOC 2',
      'Dedicated success manager',
      '99.99% uptime SLA',
    ],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, transparent pricing"
          subtitle="Start free and scale as you grow. No hidden fees, no surprises on your invoice."
        />

        <Reveal className="mt-8 flex items-center justify-center gap-3">
          <span className={cn('text-sm font-medium', !yearly && 'text-foreground', yearly && 'text-muted-foreground')}>
            Monthly
          </span>
          <Switch checked={yearly} onCheckedChange={setYearly} aria-label="Toggle yearly billing" />
          <span className={cn('text-sm font-medium', yearly && 'text-foreground', !yearly && 'text-muted-foreground')}>
            Yearly
          </span>
          <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
            Save 20%
          </span>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const price = yearly ? plan.yearly : plan.monthly;
            return (
              <Reveal key={plan.name} delay={i * 100}>
                <div
                  className={cn(
                    'relative flex h-full flex-col rounded-2xl border bg-card p-8 transition-all duration-300',
                    plan.highlighted
                      ? 'border-primary/50 shadow-2xl shadow-primary/10 ring-1 ring-primary/30'
                      : 'border-border/70 hover:border-primary/30 hover:shadow-lg',
                  )}
                >
                  {plan.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
                  <div className="mt-6 flex items-end gap-1">
                    {price === null ? (
                      <span className="text-4xl font-bold tracking-tight">Custom</span>
                    ) : (
                      <>
                        <span className="text-4xl font-bold tracking-tight">${price}</span>
                        <span className="mb-1 text-sm text-muted-foreground">/mo</span>
                      </>
                    )}
                  </div>
                  {price !== null && yearly && price > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">billed annually</p>
                  )}
                  <Button
                    className="mt-6 w-full"
                    variant={plan.highlighted ? 'default' : 'outline'}
                  >
                    {plan.cta}
                  </Button>
                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm">
                        <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Check className="h-3 w-3" />
                        </span>
                        <span className="text-muted-foreground">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
