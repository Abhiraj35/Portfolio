import Github from '@/components/svgs/Github';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';

export { skillComponents } from '@/config/Skills';

export const heroConfig = {
  // Personal Information
  name: 'Abhiraj Kumar',
  title: 'Full-Stack Software Engineer',
  location: 'Kolkata, India',
  email: 'abhirajkumar01.dev@gmail.com',

  // Description Configuration
  description: {
    intro: 'I build developer tools and real-time web applications.',
    availability: 'Open to full-time software engineering roles.',
  },

  // Buttons Configuration
  buttons: [
    {
      variant: 'outline',
      text: 'Résumé',
      href: '/documents/resume.pdf',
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
    name: 'GitHub',
    href: 'https://github.com/abhiraj35',
    icon: <Github />,
  },
  {
    name: 'Email',
    href: 'mailto:abhirajkumar01.dev@gmail.com',
    icon: <Mail />,
  },
];

