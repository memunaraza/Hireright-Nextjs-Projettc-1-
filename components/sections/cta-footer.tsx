'use client';

import Link from 'next/link';
import { ArrowRight, BarChart3, Twitter, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/reveal';

const footerLinks = {
  Product: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Customers', 'Contact'],
  Resources: ['Docs', 'API reference', 'Guides', 'Community', 'Status'],
  Legal: ['Privacy', 'Terms', 'Security', 'DPA', 'SOC 2'],
};

export function CTA() {
  return (
    <>
      <section className="px-4 pb-24 sm:px-6 sm:pb-32 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-accent px-6 py-16 text-center shadow-2xl shadow-primary/30 sm:px-16 sm:py-24">
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-3xl animate-float" />
            <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-white/10 blur-3xl animate-float-slow" />
            <div className="relative">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-5xl">
                Ready to see your data clearly?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-balance text-base text-white/90 sm:text-lg">
                Join 4,000+ teams shipping faster with Lumina. Start your free trial today — no credit
                card, no commitment.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" variant="secondary" className="group h-12 px-7 text-base" asChild>
                  <Link href="#">
                    Start free trial
                    <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/40 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="#">Book a demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="border-t border-border/60 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
            <div className="col-span-2">
              <Link href="#" className="flex items-center gap-2">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent text-primary-foreground">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <span className="text-lg font-semibold tracking-tight">Lumina</span>
              </Link>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                Analytics that actually drive growth. Built for product teams who move fast.
              </p>
              <div className="mt-5 flex gap-3">
                {[Twitter, Github, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    aria-label="social link"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerLinks).map(([heading, items]) => (
              <div key={heading}>
                <h3 className="text-sm font-semibold">{heading}</h3>
                <ul className="mt-4 space-y-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Lumina, Inc. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground">
              Built with care for product teams.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
