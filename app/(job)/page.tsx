'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Search,
  MapPin,
  ArrowRight,
  Code2,
  Palette,
  Box,
  Megaphone,
  TrendingUp,
  Database,
  Settings,
  Wallet,
  Star,
  Building2,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/reveal';
import { JobCard } from '@/components/job/job-card';
import { jobs, companies, categories } from '@/lib/jobs';
import { cn } from '@/lib/utils';

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Palette,
  Box,
  Megaphone,
  TrendingUp,
  Database,
  Settings,
  Wallet,
};

export default function HomePage() {
  const [query, setQuery] = useState('');

  const featuredJobs = jobs.filter((j) => j.featured);
  const recentJobs = jobs.slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-grid mask-fade-b opacity-50" />
        <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-transparent blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge
              variant="secondary"
              className="mb-6 gap-1.5 rounded-full border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-blue-600"
            >
              <Star className="h-3.5 w-3.5" />
              <span className="text-xs font-semibold tracking-wide">
                Over 2,400 jobs from 800+ companies
              </span>
            </Badge>

            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Find your next{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                dream job
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-muted-foreground sm:text-xl">
              Browse thousands of open roles at fast-growing startups and established companies.
              Your next opportunity is one search away.
            </p>

            {/* Search bar */}
            <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-border/70 bg-card p-2 shadow-xl shadow-blue-500/5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Job title, keyword, or company"
                    className="border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                  />
                </div>
                <div className="hidden h-8 w-px bg-border sm:block" />
                <div className="relative flex-1">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Location or remote"
                    className="border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                  />
                </div>
                <Button size="lg" className="sm:px-6" asChild>
                  <Link href="/jobs">
                    Search
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>Popular:</span>
              {['Frontend', 'Remote', 'Product Designer', 'Senior', 'Backend'].map((tag) => (
                <Link
                  key={tag}
                  href="/jobs"
                  className="rounded-full border border-border/70 bg-card px-3 py-1 text-xs font-medium transition-colors hover:border-blue-500/40 hover:text-blue-600"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-border/60 bg-muted/30 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: '2,400+', label: 'Open positions' },
            { value: '800+', label: 'Hiring companies' },
            { value: '120k', label: 'Monthly applicants' },
            { value: '94%', label: 'Match rate' },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Browse by category</h2>
            <p className="mt-3 text-muted-foreground">Explore roles across the most in-demand fields.</p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {categories.map((cat, i) => {
              const Icon = iconMap[cat.icon] ?? Code2;
              return (
                <Reveal key={cat.name} delay={i * 60}>
                  <Link
                    href="/jobs"
                    className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5"
                  >
                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-cyan-500/15 text-blue-600 ring-1 ring-blue-500/20">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold tracking-tight">{cat.name}</p>
                      <p className="text-xs text-muted-foreground">{cat.count} open roles</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured jobs */}
      <section className="bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured roles</h2>
              <p className="mt-3 text-muted-foreground">Hand-picked opportunities from top companies.</p>
            </div>
            <Button variant="outline" asChild className="hidden sm:inline-flex">
              <Link href="/jobs">
                View all jobs
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job, i) => (
              <Reveal key={job.id} delay={i * 80}>
                <JobCard job={job} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Top companies */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Top companies hiring</h2>
            <p className="mt-3 text-muted-foreground">Discover teams that are actively growing.</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {companies.map((c, i) => (
              <Reveal key={c.id} delay={i * 80}>
                <Link
                  href={`/companies/${c.id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5"
                >
                  <span
                    className={cn(
                      'flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-gradient-to-br text-base font-bold text-white shadow-md',
                      c.logoColor,
                    )}
                  >
                    {c.logo}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold tracking-tight group-hover:text-blue-600">
                      {c.name}
                    </h3>
                    <p className="truncate text-sm text-muted-foreground">{c.description}</p>
                    <div className="mt-1.5 flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Building2 className="h-3 w-3" />
                        {c.industry}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {c.size}
                      </span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-blue-500/10 text-blue-600">
                    {c.openRoles} roles
                  </Badge>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recent jobs */}
      <section className="border-t border-border/60 bg-muted/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Recently posted</h2>
              <p className="mt-3 text-muted-foreground">The latest jobs fresh off the press.</p>
            </div>
            <Button variant="outline" asChild className="hidden sm:inline-flex">
              <Link href="/jobs">
                View all
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {recentJobs.map((job, i) => (
              <Reveal key={job.id} delay={i * 60}>
                <JobCard job={job} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 px-6 py-16 text-center shadow-2xl shadow-blue-500/30 sm:px-16 sm:py-20">
            <div className="absolute inset-0 bg-grid opacity-20" />
            <div className="relative">
              <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Hiring? Post a job in minutes
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-balance text-white/90">
                Reach 120,000+ candidates actively looking for their next role. Your first post is on us.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" variant="secondary" className="h-12 px-7 text-base" asChild>
                  <Link href="/post">
                    Post a job
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 border-white/40 bg-transparent px-7 text-base text-white hover:bg-white/10 hover:text-white"
                  asChild
                >
                  <Link href="/companies">View companies</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
