import Link from 'next/link';
import { Briefcase, Twitter, Github, Linkedin } from 'lucide-react';

const footerLinks = {
  'For candidates': ['Browse jobs', 'Browse companies', 'Salary guide', 'Career resources'],
  'For employers': ['Post a job', 'Pricing', 'Talent search', 'Employer blog'],
  Company: ['About', 'Blog', 'Careers', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
};

export function JobFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-6">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                <Briefcase className="h-5 w-5" />
              </span>
              <span className="text-lg font-semibold tracking-tight">Hireright</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              The job board for ambitious teams. Find work you love at companies that move fast.
            </p>
            <div className="mt-5 flex gap-3">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 text-muted-foreground transition-colors hover:border-blue-500/40 hover:text-blue-600"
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
            © {new Date().getFullYear()} Hireright, Inc. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">Built for ambitious teams.</p>
        </div>
      </div>
    </footer>
  );
}
