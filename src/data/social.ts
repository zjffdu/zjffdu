export interface SocialLink {
  name: string;
  url: string;
  handle: string;
  icon: 'github' | 'twitter' | 'linkedin';
}

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/zjffdu',
    handle: '@zjffdu',
    icon: 'github',
  },
  {
    name: 'Twitter / X',
    url: 'https://twitter.com/zjffdu',
    handle: '@zjffdu',
    icon: 'twitter',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/zjffdu',
    handle: 'zjffdu',
    icon: 'linkedin',
  },
];
