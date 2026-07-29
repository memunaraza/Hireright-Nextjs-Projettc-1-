'use client';

import Link from 'next/link';
import { ArrowRight, Play, Sparkles, TrendingUp, Users, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-60" />
      <div className="absolute left-1/2 top-0 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-primary/20 via-accent/10 to-transparent blur-3xl" />
      <div className="absolute right-0 top-40 -z-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float-slow" />
      <div className="absolute left-0 top-64 -z-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-float" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge
            variant="secondary"
            className="mb-6 gap-1.5 rounded-full border-primary/20 bg-primary/5 px-4 py-1.5 text-primary"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span className="text-xs font-semibold tracking-wide">
              Introducing Lumina 2.0 — AI-powered insights
            </span>
          </Badge>

          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Analytics that{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              actually drive
            </span>{' '}
            growth
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
            Lumina turns raw product data into clear decisions. Track revenue, retention, and user
            behavior in one beautifully simple dashboard — no SQL required.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="group h-12 px-7 text-base shadow-xl shadow-primary/25" asChild>
              <Link href="#pricing">
                Start free trial
                <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-7 text-base" asChild>
              <Link href="#how">
                <Play className="mr-1 h-4 w-4" />
                Watch demo
              </Link>
            </Button>
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            No credit card required · 14-day free trial · Cancel anytime
          </p>
        </div>

        {/* Dashboard mockup */}
        <div className="relative mx-auto mt-16 max-w-5xl">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-primary/20 to-accent/20 blur-2xl" />
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-card shadow-2xl shadow-primary/10">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-border/80 bg-muted/40 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-500/80" />
              <div className="mx-auto flex items-center gap-2 rounded-md bg-background/80 px-3 py-1 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                app.lumina.io/dashboard
              </div>
            </div>

            {/* Dashboard body */}
            <div className="grid grid-cols-12 gap-4 p-4 sm:p-6">
              {/* Sidebar */}
              <aside className="col-span-3 hidden flex-col gap-1 sm:flex">
                {['Overview', 'Revenue', 'Funnel', 'Cohorts', 'Settings'].map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                      i === 0 ? 'bg-primary/10 text-primary' : 'text-muted-foreground'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-primary' : 'bg-muted-foreground/40'}`} />
                    {item}
                  </div>
                ))}
              </aside>

              {/* Main */}
              <div className="col-span-12 sm:col-span-9">
                {/* KPI cards */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { icon: DollarSign, label: 'Revenue', value: '$48.2k', delta: '+12.4%' },
                    { icon: Users, label: 'Active users', value: '8,942', delta: '+8.1%' },
                    { icon: TrendingUp, label: 'Conversion', value: '4.7%', delta: '+1.3%' },
                  ].map((k) => (
                    <div key={k.label} className="rounded-xl border border-border/70 bg-background p-3">
                      <div className="flex items-center justify-between">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <k.icon className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[10px] font-semibold text-green-600">{k.delta}</span>
                      </div>
                      <p className="mt-2 text-lg font-bold tracking-tight">{k.value}</p>
                      <p className="text-[10px] text-muted-foreground">{k.label}</p>
                    </div>
                  ))}
                </div>

                {/* Chart */}
                <div className="mt-4 rounded-xl border border-border/70 bg-background p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold">Revenue over time</p>
                    <div className="flex gap-1.5">
                      <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">7D</span>
                      <span className="rounded-md px-2 py-0.5 text-[10px] text-muted-foreground">30D</span>
                      <span className="rounded-md px-2 py-0.5 text-[10px] text-muted-foreground">90D</span>
                    </div>
                  </div>
                  <div className="mt-4 flex h-32 items-end gap-1.5">
                    {[42, 58, 35, 70, 52, 84, 61, 92, 73, 100, 80, 95].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-primary/40 to-primary transition-all"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
