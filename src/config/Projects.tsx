import NodeJs from '@/components/technologies/NodeJs';
import JavaScript from '@/components/technologies/JavaScript';
import ReactIcon from '@/components/technologies/ReactIcon';
import Redis from '@/components/technologies/Redis';
import TailwindCss from '@/components/technologies/TailwindCss';
import TypeScript from '@/components/technologies/TypeScript';
import { Project } from '@/types/project';
import Bun from '@/components/technologies/Bun';
import NextJs from '@/components/technologies/NextJs';
import Shadcn from '@/components/technologies/Shadcn';
import Pnpm from '@/components/technologies/Pnpm';
import ConvexLogo from '@/components/svgs/ConvexLogo';
import SocketIo from '@/components/technologies/SocketIo';

export const projects: Project[] = [
  {
    title: 'bextool',
    description:
      'Open-source CLI with 10+ templates and 500+ npm downloads on day one.',
    image: '/project/bextool.webp',
    link: 'https://bextool.tech',
    github: 'https://github.com/bextool-cli/bextool',
    technologies: [
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'React.js', icon: <ReactIcon key="react" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    ],
    live: 'https://bextool.tech',
    details: false,
    projectDetailsPageSlug: '/projects/bextool',
    isWorking: true,
  },
  {
    title: 'TypeWing',
    description:
      'Typing races for up to 8 players, with live speed updates as they type.',
    image: '/project/typewing.webp',
    link: 'https://type-wing.vercel.app',
    github: 'https://github.com/Abhiraj35/TypeWing',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React.js', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Socket.IO', icon: <SocketIo key="socketio" /> },
    ],
    live: 'https://type-wing.vercel.app',
    details: false,
    projectDetailsPageSlug: '/projects/typewing',
    isWorking: true,
  },
  {
    title: 'InkHive',
    description:
      'AI agents turn one topic into a blog post, newsletter, and social posts.',
    image: '/project/inkhive.webp',
    link: 'https://ink-hive-pearl.vercel.app',
    github: 'https://github.com/Abhiraj35/InkHive',
    technologies: [
      { name: 'Pnpm', icon: <Pnpm key="pnpm" /> },
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Convex', icon: <ConvexLogo key="convex" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'shadcn/ui', icon: <Shadcn key="shadcn" /> },
    ],
    live: 'https://ink-hive-pearl.vercel.app',
    details: false,
    projectDetailsPageSlug: '/projects/inkhive',
    isWorking: true,
  },
  {
    title: 'Flux-Private Chat App',
    description:
      'Real-time chat with private rooms that expire after 10 minutes.',
    image: '/project/flux.webp',
    link: 'https://flux-chat-app.vercel.app',
    github: 'https://github.com/Abhiraj35/Real-time-chat-app',
    technologies: [
      { name: 'Bun.js', icon: <Bun key="bun" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
      { name: 'Redis', icon: <Redis key="redis" /> },
    ],
    live: 'https://flux-chat-app.vercel.app',
    details: false,
    projectDetailsPageSlug: '/projects/flux',
    isWorking: true,
  },
  {
    title: 'GitTutorial',
    description:
      'Gemini turns a public GitHub repository into a chapter-by-chapter tutorial.',
    image: '/project/git-tutorial.webp',
    link: 'https://git-tutorials.netlify.app',
    github: 'https://github.com/Abhiraj35/GitTutorial',
    technologies: [
      { name: 'React.js', icon: <ReactIcon key="react" /> },
      { name: 'JavaScript', icon: <JavaScript key="javascript" /> },
      { name: 'Tailwind CSS', icon: <TailwindCss key="tailwindcss" /> },
    ],
    live: 'https://git-tutorials.netlify.app',
    details: false,
    projectDetailsPageSlug: '/projects/GitTutorial',
    isWorking: true,
  },
];
