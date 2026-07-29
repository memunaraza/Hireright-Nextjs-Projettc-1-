'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Building2, Users, MapPin, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { JobCard } from '@/components/job/job-card';
import { Reveal } from '@/components/reveal';
import { companies, jobs } from '@/lib/jobs';
import { cn } from '@/lib/utils';

export default function CompanyDetailPage({ params }: { params: { id: string } }) {
  const company = companies.find((c) => c.id === params.id);
  if (!company) notFound();

  const companyJobs = jobs.filter((j) => j.company === company.name);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/companies"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to companies
      </Link>

      {/* Company header */}
      <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card p-8 shadow-sm">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
          <span
            className={cn(
              'flex h-20 w-20 flex-none items-center justify-center rounded-2xl bg-gradient-to-br text-2xl font-bold text-white shadow-lg',
              company.logoColor,
            )}
          >
            {company.logo}
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{company.name}</h1>
              <Badge variant="secondary" className="bg-blue-500/10 text-blue-600">
                {company.industry}
              </Badge>
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              {company.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4" />
                {company.size} employees
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4" />
                {company.industry}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {company.location}
              </span>
              <span className="flex items-center gap-1.5 font-medium text-blue-600">
                <Briefcase className="h-4 w-4" />
                {company.openRoles} open roles
              </span>
            </div>
          </div>
          <Button className="sm:flex-none">Follow company</Button>
        </div>
      </div>

      {/* Open roles */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">
          Open roles at {company.name}
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            ({companyJobs.length})
          </span>
        </h2>

        {companyJobs.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-border bg-card py-16 text-center">
            <p className="text-lg font-semibold">No open roles right now</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Follow the company to be notified when new roles open.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {companyJobs.map((job, i) => (
              <Reveal key={job.id} delay={i * 70}>
                <JobCard job={job} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
