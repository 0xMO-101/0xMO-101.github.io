export const SITE = {
  name: '0xMO-101',
  author: 'Mohamed Amr',
  handle: '@0xMO-101',
  role: 'Cybersecurity Student · Network Operations & Monitoring',
  tagline: 'I break my own lab, then write down what the telemetry says.',
  description:
    'Portfolio of Mohamed Amr — cybersecurity student at Arab Open University. TryHackMe Fundamentals writeups, home-lab notes, DetectCheck graduation project, skills and certifications in progress.',
  email: 'mohamed09amr0@gmail.com',
  location: 'Cairo, Egypt · UTC+2',
  github: 'https://github.com/0xMO-101',
  linkedin: 'https://www.linkedin.com/in/mohamed-amr-883587301',
} as const;

export const NAV = [
  { href: '/', label: 'Home', index: '00' },
  { href: '/about/', label: 'About Me', index: '01' },
  { href: '/skills/', label: 'Skills', index: '02' },
  { href: '/projects/', label: 'Projects', index: '03' },
  { href: '/writeups/', label: 'Writeups', index: '04' },
  { href: '/labs/', label: 'Labs', index: '05' },
  { href: '/knowledge-base/', label: 'Knowledge Base', index: '06' },
  { href: '/certifications/', label: 'Certifications', index: '07' },
] as const;

export const STATUS_LABEL: Record<string, string> = {
  active: 'active',
  shipped: 'shipped',
  archived: 'archived',
  wip: 'in progress',
  solved: 'solved',
  retired: 'retired',
  documented: 'documented',
  building: 'building',
  planned: 'planned',
};
