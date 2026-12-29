import Github from '@/components/svgs/Github';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';

export { skillComponents } from '@/config/Skills';

export const heroConfig = {
  // Personal Information
  name: 'Abhiraj Kumar',
  title: 'Full-Stack Software Engineer',
  avatar: '/assets/logo.webp',
  location: 'Kolkata, India',
  email: 'abhirajkumar01.dev@gmail.com',

  // Skills Configuration
  skills: [
    {
      name: 'Next.js',
      href: 'https://nextjs.org/',
      component: 'NextJs',
    },
    {
      name: 'TypeScript',
      href: 'https://www.typescriptlang.org/',
      component: 'TypeScript',
    },
    {
      name: 'React',
      href: 'https://react.dev/',
      component: 'ReactIcon',
    },
    {
      name: 'Node.js',
      href: 'https://nodejs.org/',
      component: 'NodeJs',
    },
    {
      name: 'MongoDB',
      href: 'https://www.mongodb.com/',
      component: 'MongoDB',
    },
  ],

  // Description Configuration
  description: {
    intro:
      'I build web applications, developer tools, and real-time experiences. I enjoy working across the stack, from designing thoughtful interfaces to engineering the systems behind them.',
    project: {
      name: 'ShiftCN',
      href: 'https://shiftui.vercel.app/',
      description: 'a registry of accessible React components',
    },
    stack: 'My stack includes {skills:0}, {skills:1}, {skills:2}, {skills:3}, and {skills:4}.',
  },

  // Buttons Configuration
  buttons: [
    {
      variant: 'outline',
      text: 'Resume / CV',
      href: '/resume',
      icon: 'CV',
    },
  ],
};

// Social Links Configuration
export const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/abhiraj01/',
    icon: <LinkedIn />,
  },
  {
    name: 'Github',
    href: 'https://github.com/abhiraj35',
    icon: <Github />,
  },
  {
    name: 'Email',
    href: 'mailto:abhirajkumar01.dev@gmail.com',
    icon: <Mail />,
  },
];

