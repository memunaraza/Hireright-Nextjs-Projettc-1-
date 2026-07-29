'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  MapPin,
  Briefcase,
  DollarSign,
  Clock,
  ArrowLeft,
  Check,
  Share2,
  Bookmark,
  Building2,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { jobs } from '@/lib/jobs';
import { cn } from '@/lib/utils';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = jobs.find((j) => j.id === params.id);
  if (!job) notFound();

  const [saved, setSaved] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/jobs"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to jobs
      </Link>

      {/* Header card */}
      <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <span
            className={cn(
              'flex h-16 w-16 flex-none items-center justify-center rounded-2xl bg-gradient-to-br text-xl font-bold text-white shadow-lg',
              job.logoColor,
            )}
          >
            {job.companyLogo}
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-muted-foreground">{job.company}</span>
              {job.featured && (
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-600">
                  Featured
                </Badge>
              )}
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{job.title}</h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {job.remote ? 'Remote' : job.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="h-4 w-4" />
                {job.type}
              </span>
              <span className="flex items-center gap-1.5">
                <DollarSign className="h-4 w-4" />
                {job.salary}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {job.postedDaysAgo === 1 ? '1 day ago' : `${job.postedDaysAgo} days ago`}
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="flex gap-2 sm:flex-col">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setSaved((v) => !v)}
              aria-label="save job"
              className={cn(saved && 'border-blue-500/40 text-blue-600')}
            >
              <Bookmark className={cn('h-4 w-4', saved && 'fill-current')} />
            </Button>
            <Button variant="outline" size="icon" aria-label="share job">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Main content */}
        <div className="lg:col-span-2">
          <section className="prose prose-sm max-w-none">
            <h2 className="text-xl font-semibold tracking-tight">About the role</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{job.description}</p>

            <h2 className="mt-8 text-xl font-semibold tracking-tight">What you will do</h2>
            <ul className="mt-3 space-y-2">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-1 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-xl font-semibold tracking-tight">What we are looking for</h2>
            <ul className="mt-3 space-y-2">
              {job.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2 text-muted-foreground">
                  <span className="mt-1 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-blue-500/10 text-blue-600">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {r}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-xl font-semibold tracking-tight">Benefits</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.benefits.map((b) => (
                <Badge key={b} variant="secondary" className="bg-muted text-foreground">
                  {b}
                </Badge>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            {/* Apply card */}
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
              {submitted ? (
                <div className="text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10 text-green-600">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-3 font-semibold">Application sent!</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {job.company} will reach out if there is a match.
                  </p>
                  <Button variant="outline" className="mt-4 w-full" asChild>
                    <Link href="/jobs">Browse more jobs</Link>
                  </Button>
                </div>
              ) : (
                <>
                  <h3 className="font-semibold">Apply for this role</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Quick application — no account needed.
                  </p>
                  <form
                    className="mt-4 space-y-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                  >
                    <div>
                      <Label htmlFor="name" className="text-xs">
                        Full name
                      </Label>
                      <Input id="name" placeholder="Jane Doe" className="mt-1" required />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-xs">
                        Email
                      </Label>
                      <Input id="email" type="email" placeholder="jane@email.com" className="mt-1" required />
                    </div>
                    <div>
                      <Label htmlFor="resume" className="text-xs">
                        Resume link
                      </Label>
                      <Input id="resume" placeholder="https://..." className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="note" className="text-xs">
                        Why are you a good fit?
                      </Label>
                      <Textarea id="note" placeholder="Tell us briefly..." className="mt-1" rows={3} />
                    </div>
                    <Button type="submit" className="w-full">
                      Submit application
                    </Button>
                  </form>
                </>
              )}
            </div>

            {/* Company card */}
            <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
              <h3 className="font-semibold">About {job.company}</h3>
              <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  Industry: Technology
                </p>
                <p className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Size: 200-500 employees
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {job.location}
                </p>
              </div>
              <Button variant="outline" className="mt-4 w-full" asChild>
                <Link href="/companies">View company profile</Link>
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
