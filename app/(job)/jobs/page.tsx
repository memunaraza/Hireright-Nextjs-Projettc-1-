'use client';

import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { JobCard } from '@/components/job/job-card';
import { Reveal } from '@/components/reveal';
import { jobs, categories } from '@/lib/jobs';
import { cn } from '@/lib/utils';

const jobTypes = ['Full-time', 'Part-time', 'Contract', 'Internship'];

export default function JobsPage() {
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sort, setSort] = useState<'recent' | 'salary'>('recent');

  const filtered = useMemo(() => {
    let result = jobs.filter((job) => {
      const matchesQuery =
        !query ||
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.company.toLowerCase().includes(query.toLowerCase()) ||
        job.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()));
      const matchesCategory =
        selectedCategories.length === 0 || selectedCategories.includes(job.category);
      const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
      const matchesRemote = !remoteOnly || job.remote;
      return matchesQuery && matchesCategory && matchesType && matchesRemote;
    });

    if (sort === 'salary') {
      result = [...result].sort((a, b) => {
        const aMax = parseInt(a.salary.replace(/[^0-9]/g, ''), 10);
        const bMax = parseInt(b.salary.replace(/[^0-9]/g, ''), 10);
        return bMax - aMax;
      });
    } else {
      result = [...result].sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
    }
    return result;
  }, [query, selectedCategories, selectedTypes, remoteOnly, sort]);

  const toggleCategory = (cat: string) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };
  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const clearAll = () => {
    setQuery('');
    setSelectedCategories([]);
    setSelectedTypes([]);
    setRemoteOnly(false);
  };

  const activeCount =
    selectedCategories.length + selectedTypes.length + (remoteOnly ? 1 : 0) + (query ? 1 : 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">All jobs</h1>
        <p className="mt-2 text-muted-foreground">
          Browse {jobs.length} open roles across {new Set(jobs.map((j) => j.company)).size} companies.
        </p>
      </div>

      {/* Search */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, company, or skill"
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={remoteOnly ? 'default' : 'outline'}
            onClick={() => setRemoteOnly((v) => !v)}
            className="gap-1.5"
          >
            <MapPin className="h-4 w-4" />
            Remote
          </Button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'recent' | 'salary')}
            className="rounded-lg border border-input bg-background px-3 py-2 text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="recent">Most recent</option>
            <option value="salary">Highest salary</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar filters */}
        <aside className="hidden w-64 flex-none lg:block">
          <div className="sticky top-24 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </h3>
              {activeCount > 0 && (
                <button
                  onClick={clearAll}
                  className="text-xs font-medium text-blue-600 hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Category
              </h4>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label
                    key={cat.name}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.name)}
                      onChange={() => toggleCategory(cat.name)}
                      className="h-4 w-4 rounded border-border text-blue-600 focus:ring-blue-500"
                    />
                    <span className="flex-1">{cat.name}</span>
                    <span className="text-xs text-muted-foreground">{cat.count}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Job type
              </h4>
              <div className="space-y-2">
                {jobTypes.map((type) => (
                  <label
                    key={type}
                    className="flex cursor-pointer items-center gap-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={selectedTypes.includes(type)}
                      onChange={() => toggleType(type)}
                      className="h-4 w-4 rounded border-border text-blue-600 focus:ring-blue-500"
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="min-w-0 flex-1">
          {/* Mobile filter chips */}
          <div className="mb-4 flex flex-wrap gap-2 lg:hidden">
            {categories.slice(0, 4).map((cat) => (
              <button
                key={cat.name}
                onClick={() => toggleCategory(cat.name)}
                className={cn(
                  'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                  selectedCategories.includes(cat.name)
                    ? 'border-blue-500 bg-blue-500/10 text-blue-600'
                    : 'border-border text-muted-foreground',
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{filtered.length}</span> jobs found
            </p>
            {activeCount > 0 && (
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="gap-1 bg-blue-500/10 text-blue-600">
                  {activeCount} active
                  <button onClick={clearAll} aria-label="clear filters">
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              </div>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border bg-card py-20 text-center">
              <p className="text-lg font-semibold">No jobs match your filters</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try adjusting your search or clearing some filters.
              </p>
              <Button variant="outline" onClick={clearAll} className="mt-4">
                Clear filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filtered.map((job, i) => (
                <Reveal key={job.id} delay={Math.min(i * 50, 300)}>
                  <JobCard job={job} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
