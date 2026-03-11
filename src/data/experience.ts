export interface Experience {
  company: string;
  role: string;
  period: string;
  description?: string;
}

export const experiences: Experience[] = [
  {
    company: 'A.P. Moller - Maersk',
    role: 'Senior AI Engineer',
    period: '2025 – Present',
    description: 'Building AI systems for global shipping and logistics at scale.',
  },
  {
    company: 'eBay',
    role: 'Senior MTS',
    period: '2022 – 2025',
    description: 'Developed large-scale data and AI infrastructure for e-commerce.',
  },
  {
    company: '阿里云 (Alibaba Cloud)',
    role: 'Staff Engineer',
    period: '2018 – 2022',
    description: 'Led big data platform engineering for cloud infrastructure.',
  },
  {
    company: 'Hortonworks',
    role: 'Senior Software Engineer',
    period: '2014 – 2018',
    description: 'Core contributor to open-source big data tooling and Apache projects.',
  },
];

export interface Education {
  school: string;
  degree: string;
  period: string;
}

export const education: Education[] = [
  {
    school: 'Fudan University',
    degree: 'MS, NLP / Machine Learning',
    period: '2005 – 2008',
  },
  {
    school: 'Zhejiang University',
    degree: 'BS, Computer Science',
    period: '2001 – 2005',
  },
];
