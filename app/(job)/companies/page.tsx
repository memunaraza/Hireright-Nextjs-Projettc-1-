'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Building2, Users, MapPin, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Reveal } from '@/components/reveal';
import { companies } from '@/lib/jobs';
import { cn } from '@/lib/utils';

export default function CompaniesPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () =>
      companies.filter(
        (c) =>
          !query ||
          c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.industry.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Companies hiring</h1>
        <p className="mt-2 text-muted-foreground">
          Discover {companies.length} companies actively looking for talent.
        </p>
      </div>

      <div className="relative mb-8 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by company or industry"
          className="pl-10"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card py-20 text-center">
          <p className="text-lg font-semibold">No companies found</p>
          <p className="mt-2 text-sm text-muted-foreground">Try a different search term.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c, i) => (
            <Reveal key={c.id} delay={i * 70}>
              <Link
                href={`/companies/${c.id}`}
                className="group block h-full rounded-2xl border border-border/70 bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      'flex h-14 w-14 flex-none items-center justify-center rounded-xl bg-gradient-to-br text-lg font-bold text-white shadow-md',
                      c.logoColor,
                    )}
                  >
                    {c.logo}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold tracking-tight group-hover:text-blue-600">
                      {c.name}
                    </h3>
                    <Badge variant="secondary" className="mt-1 bg-blue-500/10 text-blue-600">
                      {c.industry}
                    </Badge>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5" />
                    {c.size}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {c.location}
                  </span>
                  <span className="flex items-center gap-1.5 font-medium text-blue-600">
                    {c.openRoles} roles
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
