import Link from 'next/link';
import { MapPin, Briefcase, Clock, DollarSign } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { type Job } from '@/lib/jobs';
import { cn } from '@/lib/utils';

export function JobCard({ job, className }: { job: Job; className?: string }) {
  return (
    <Link
      href={`/jobs/${job.id}`}
      className={cn(
        'group block rounded-2xl border border-border/70 bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5',
        className,
      )}
    >
      <div className="flex items-start gap-4">
        <span
          className={cn(
            'flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow-md',
            job.logoColor,
          )}
        >
          {job.companyLogo}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-medium text-muted-foreground">
              {job.company}
            </span>
            {job.featured && (
              <Badge variant="secondary" className="bg-blue-500/10 text-blue-600">
                Featured
              </Badge>
            )}
          </div>
          <h3 className="mt-0.5 truncate text-base font-semibold tracking-tight group-hover:text-blue-600">
            {job.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {job.remote ? 'Remote' : job.location}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="h-3.5 w-3.5" />
              {job.type}
            </span>
            <span className="flex items-center gap-1">
              <DollarSign className="h-3.5 w-3.5" />
              {job.salary}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {job.postedDaysAgo === 1 ? '1d ago' : `${job.postedDaysAgo}d ago`}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
