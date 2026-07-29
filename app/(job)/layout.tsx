import { JobNavbar } from '@/components/job/navbar';
import { JobFooter } from '@/components/job/footer';

export default function JobLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <JobNavbar />
      <div className="flex-1">{children}</div>
      <JobFooter />
    </div>
  );
}
