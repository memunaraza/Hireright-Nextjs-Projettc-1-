'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, ArrowLeft, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Reveal } from '@/components/reveal';

export default function PostJobPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10 text-green-600">
          <Check className="h-8 w-8" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight">Job posted successfully!</h1>
        <p className="mt-2 text-muted-foreground">
          Your listing is now live. We will promote it to relevant candidates right away.
        </p>
        <div className="mt-8 flex gap-3">
          <Button asChild>
            <Link href="/jobs">View all jobs</Link>
          </Button>
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Post another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back home
      </Link>

      <Reveal>
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1 text-xs font-semibold text-blue-600">
          <Sparkles className="h-3 w-3" />
          First post is free
        </div>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Post a job</h1>
        <p className="mt-2 text-muted-foreground">
          Reach 120,000+ candidates actively looking for their next role.
        </p>
      </Reveal>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="mt-8 space-y-5 rounded-2xl border border-border/70 bg-card p-6 shadow-sm sm:p-8"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="title">Job title</Label>
            <Input id="title" placeholder="Senior Frontend Engineer" className="mt-1.5" required />
          </div>
          <div>
            <Label htmlFor="company">Company name</Label>
            <Input id="company" placeholder="Acme Inc." className="mt-1.5" required />
          </div>
          <div>
            <Label htmlFor="location">Location</Label>
            <Input id="location" placeholder="San Francisco, CA" className="mt-1.5" required />
          </div>
          <div>
            <Label htmlFor="salary">Salary range</Label>
            <Input id="salary" placeholder="$120k - $160k" className="mt-1.5" required />
          </div>
        </div>

        <div>
          <Label htmlFor="description">Job description</Label>
          <Textarea
            id="description"
            placeholder="Describe the role, responsibilities, and what makes it exciting..."
            className="mt-1.5"
            rows={6}
            required
          />
        </div>

        <div>
          <Label htmlFor="tags">Skills (comma separated)</Label>
          <Input id="tags" placeholder="React, TypeScript, Tailwind" className="mt-1.5" />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="remote"
            className="h-4 w-4 rounded border-border text-blue-600 focus:ring-blue-500"
          />
          <Label htmlFor="remote" className="text-sm font-normal">
            This is a remote-friendly role
          </Label>
        </div>

        <div className="border-t border-border/60 pt-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Total: $0</p>
              <p className="text-xs text-muted-foreground">First post free — then $299/post</p>
            </div>
            <Button type="submit" size="lg">
              Publish job
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
