export type Job = {
  id: string;
  title: string;
  company: string;
  companyLogo: string; // initials
  logoColor: string; // tailwind gradient classes
  location: string;
  remote: boolean;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  salary: string;
  category: string;
  postedDaysAgo: number;
  description: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
  tags: string[];
  featured: boolean;
};

export type Company = {
  id: string;
  name: string;
  logo: string;
  logoColor: string;
  industry: string;
  size: string;
  location: string;
  description: string;
  openRoles: number;
};

export const categories = [
  { name: 'Engineering', icon: 'Code2', count: 142 },
  { name: 'Design', icon: 'Palette', count: 68 },
  { name: 'Product', icon: 'Box', count: 54 },
  { name: 'Marketing', icon: 'Megaphone', count: 47 },
  { name: 'Sales', icon: 'TrendingUp', count: 39 },
  { name: 'Data', icon: 'Database', count: 31 },
  { name: 'Operations', icon: 'Settings', count: 24 },
  { name: 'Finance', icon: 'Wallet', count: 18 },
];

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    company: 'Northwind',
    companyLogo: 'NW',
    logoColor: 'from-blue-500 to-cyan-500',
    location: 'San Francisco, CA',
    remote: true,
    type: 'Full-time',
    salary: '$160k - $210k',
    category: 'Engineering',
    postedDaysAgo: 1,
    description:
      'We are looking for a senior frontend engineer to build the next generation of our customer dashboard. You will own complex UI features end-to-end and mentor junior engineers.',
    responsibilities: [
      'Build and maintain our React-based customer dashboard',
      'Collaborate with designers to ship pixel-perfect interfaces',
      'Optimize application performance and accessibility',
      'Mentor junior engineers and lead code reviews',
    ],
    requirements: [
      '5+ years of frontend engineering experience',
      'Expert knowledge of React, TypeScript, and modern CSS',
      'Experience with design systems and component libraries',
      'Strong understanding of web performance fundamentals',
    ],
    benefits: ['Equity package', 'Unlimited PTO', 'Health, dental, vision', 'Remote-first culture'],
    tags: ['React', 'TypeScript', 'Tailwind', 'Next.js'],
    featured: true,
  },
  {
    id: '2',
    title: 'Product Designer',
    company: 'Driftwave',
    companyLogo: 'DW',
    logoColor: 'from-emerald-500 to-teal-500',
    location: 'New York, NY',
    remote: true,
    type: 'Full-time',
    salary: '$130k - $170k',
    category: 'Design',
    postedDaysAgo: 2,
    description:
      'Join our design team to shape the visual language of our product. You will work across the full design lifecycle from research to high-fidelity prototypes.',
    responsibilities: [
      'Lead design for core product surfaces',
      'Conduct user research and usability testing',
      'Maintain and evolve our design system',
      'Partner closely with product and engineering',
    ],
    requirements: [
      '4+ years of product design experience',
      'Strong portfolio of shipped work',
      'Proficiency in Figma and prototyping tools',
      'Experience with design systems',
    ],
    benefits: ['Equity package', 'Learning budget', 'Home office stipend', 'Flexible hours'],
    tags: ['Figma', 'Design Systems', 'Prototyping', 'Research'],
    featured: true,
  },
  {
    id: '3',
    title: 'Backend Engineer',
    company: 'Cobalt',
    companyLogo: 'CO',
    logoColor: 'from-violet-500 to-purple-500',
    location: 'Austin, TX',
    remote: false,
    type: 'Full-time',
    salary: '$150k - $195k',
    category: 'Engineering',
    postedDaysAgo: 3,
    description:
      'Design and build scalable services that power our platform. You will work on distributed systems, APIs, and data infrastructure.',
    responsibilities: [
      'Design and implement scalable backend services',
      'Build and maintain our API layer',
      'Optimize database performance and query patterns',
      'Ensure system reliability and observability',
    ],
    requirements: [
      '4+ years of backend engineering experience',
      'Strong knowledge of Go or Python',
      'Experience with PostgreSQL and distributed systems',
      'Understanding of cloud infrastructure (AWS/GCP)',
    ],
    benefits: ['Equity package', 'Health coverage', '401k match', 'Learning budget'],
    tags: ['Go', 'PostgreSQL', 'AWS', 'Kubernetes'],
    featured: true,
  },
  {
    id: '4',
    title: 'Data Scientist',
    company: 'Helio',
    companyLogo: 'HE',
    logoColor: 'from-orange-500 to-amber-500',
    location: 'Remote',
    remote: true,
    type: 'Full-time',
    salary: '$140k - $180k',
    category: 'Data',
    postedDaysAgo: 4,
    description:
      'Use machine learning and statistical analysis to drive product decisions. You will build models that power our recommendation engine.',
    responsibilities: [
      'Build and deploy machine learning models',
      'Analyze large datasets to find actionable insights',
      'Create data pipelines and experimentation frameworks',
      'Communicate findings to stakeholders',
    ],
    requirements: [
      '3+ years of data science experience',
      'Strong Python and SQL skills',
      'Experience with ML frameworks (PyTorch, scikit-learn)',
      'Knowledge of experimentation and A/B testing',
    ],
    benefits: ['Equity package', 'Remote-first', 'Conference budget', 'Health coverage'],
    tags: ['Python', 'ML', 'SQL', 'PyTorch'],
    featured: false,
  },
  {
    id: '5',
    title: 'Product Manager',
    company: 'Vantage',
    companyLogo: 'VA',
    logoColor: 'from-rose-500 to-pink-500',
    location: 'Seattle, WA',
    remote: true,
    type: 'Full-time',
    salary: '$155k - $200k',
    category: 'Product',
    postedDaysAgo: 5,
    description:
      'Drive the roadmap for our core product. You will work with engineering, design, and customers to ship features that matter.',
    responsibilities: [
      'Define and prioritize the product roadmap',
      'Write clear specs and success metrics',
      'Conduct customer interviews and research',
      'Coordinate cross-functional launches',
    ],
    requirements: [
      '5+ years of product management experience',
      'Track record of shipping successful products',
      'Strong analytical and communication skills',
      'Experience in B2B SaaS preferred',
    ],
    benefits: ['Equity package', 'Unlimited PTO', 'Health coverage', 'Remote-friendly'],
    tags: ['Roadmap', 'Strategy', 'Analytics', 'SaaS'],
    featured: false,
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    company: 'Mosaic',
    companyLogo: 'MO',
    logoColor: 'from-cyan-500 to-blue-500',
    location: 'Remote',
    remote: true,
    type: 'Contract',
    salary: '$120k - $160k',
    category: 'Engineering',
    postedDaysAgo: 6,
    description:
      'Own our infrastructure and deployment pipelines. You will help us scale from thousands to millions of users.',
    responsibilities: [
      'Manage cloud infrastructure and CI/CD pipelines',
      'Implement monitoring and alerting systems',
      'Automate deployment and scaling processes',
      'Ensure security and compliance standards',
    ],
    requirements: [
      '4+ years of DevOps or SRE experience',
      'Expert knowledge of Docker and Kubernetes',
      'Experience with Terraform or similar IaC tools',
      'Strong scripting skills (Bash, Python)',
    ],
    benefits: ['Contract-to-hire option', 'Remote-first', 'Flexible hours'],
    tags: ['Kubernetes', 'Terraform', 'Docker', 'AWS'],
    featured: false,
  },
  {
    id: '7',
    title: 'Growth Marketing Manager',
    company: 'Northwind',
    companyLogo: 'NW',
    logoColor: 'from-blue-500 to-cyan-500',
    location: 'San Francisco, CA',
    remote: true,
    type: 'Full-time',
    salary: '$120k - $155k',
    category: 'Marketing',
    postedDaysAgo: 7,
    description:
      'Lead our growth marketing efforts across paid, organic, and lifecycle channels. You will own the full-funnel strategy.',
    responsibilities: [
      'Develop and execute growth marketing strategies',
      'Manage paid acquisition campaigns across channels',
      'Build and optimize lifecycle email programs',
      'Analyze funnel performance and run experiments',
    ],
    requirements: [
      '4+ years of growth marketing experience',
      'Experience with paid channels (Google, LinkedIn, Meta)',
      'Strong analytical skills and experimentation mindset',
      'Knowledge of marketing automation tools',
    ],
    benefits: ['Equity package', 'Unlimited PTO', 'Health coverage', 'Learning budget'],
    tags: ['Growth', 'Paid Acquisition', 'Lifecycle', 'Analytics'],
    featured: false,
  },
  {
    id: '8',
    title: 'UX Researcher',
    company: 'Driftwave',
    companyLogo: 'DW',
    logoColor: 'from-emerald-500 to-teal-500',
    location: 'New York, NY',
    remote: false,
    type: 'Full-time',
    salary: '$110k - $145k',
    category: 'Design',
    postedDaysAgo: 8,
    description:
      'Conduct research that shapes product decisions. You will run studies, interviews, and usability tests across our product surface.',
    responsibilities: [
      'Plan and conduct user research studies',
      'Synthesize findings into actionable insights',
      'Build and maintain a research repository',
      'Educate the team on research best practices',
    ],
    requirements: [
      '3+ years of UX research experience',
      'Expertise in qualitative and quantitative methods',
      'Strong communication and storytelling skills',
      'Experience with research tools (UserTesting, Dovetail)',
    ],
    benefits: ['Equity package', 'Health coverage', 'Conference budget', 'Flexible hours'],
    tags: ['Research', 'Usability', 'Interviews', 'Synthesis'],
    featured: false,
  },
];

export const companies: Company[] = [
  {
    id: 'northwind',
    name: 'Northwind',
    logo: 'NW',
    logoColor: 'from-blue-500 to-cyan-500',
    industry: 'SaaS',
    size: '200-500',
    location: 'San Francisco, CA',
    description: 'Building the future of customer analytics for modern product teams.',
    openRoles: 12,
  },
  {
    id: 'driftwave',
    name: 'Driftwave',
    logo: 'DW',
    logoColor: 'from-emerald-500 to-teal-500',
    industry: 'Design Tools',
    size: '50-200',
    location: 'New York, NY',
    description: 'The collaborative design platform trusted by 10,000+ teams worldwide.',
    openRoles: 8,
  },
  {
    id: 'cobalt',
    name: 'Cobalt',
    logo: 'CO',
    logoColor: 'from-violet-500 to-purple-500',
    industry: 'Infrastructure',
    size: '200-500',
    location: 'Austin, TX',
    description: 'Scalable cloud infrastructure for the next generation of startups.',
    openRoles: 15,
  },
  {
    id: 'helio',
    name: 'Helio',
    logo: 'HE',
    logoColor: 'from-orange-500 to-amber-500',
    industry: 'AI / ML',
    size: '50-200',
    location: 'Remote',
    description: 'Machine learning platform powering intelligent product experiences.',
    openRoles: 6,
  },
  {
    id: 'vantage',
    name: 'Vantage',
    logo: 'VA',
    logoColor: 'from-rose-500 to-pink-500',
    industry: 'Product',
    size: '200-500',
    location: 'Seattle, WA',
    description: 'Helping teams build products their customers truly love.',
    openRoles: 9,
  },
  {
    id: 'mosaic',
    name: 'Mosaic',
    logo: 'MO',
    logoColor: 'from-cyan-500 to-blue-500',
    industry: 'DevOps',
    size: '50-200',
    location: 'Remote',
    description: 'The infrastructure automation platform for modern engineering teams.',
    openRoles: 11,
  },
];
