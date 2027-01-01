import NodeJs from '@/components/technologies/NodeJs';
import JavaScript from '@/components/technologies/JavaScript';
import ReactIcon from '@/components/technologies/ReactIcon';
import Redis from '@/components/technologies/Redis';
import TypeScript from '@/components/technologies/TypeScript';
import { Project } from '@/types/project';
import Bun from '@/components/technologies/Bun';
import NextJs from '@/components/technologies/NextJs';
import ConvexLogo from '@/components/svgs/ConvexLogo';
import SocketIo from '@/components/technologies/SocketIo';

export const projects: Project[] = [
  {
    title: 'bextool',
    description:
      'A CLI for starting apps from 10+ templates. Smoke tests check that each generator produces a project.',
    image: '/project/bextool.webp',
    link: 'https://bextool.tech',
    github: 'https://github.com/bextool-cli/bextool',
    technologies: [
      { name: 'Node.js', icon: <NodeJs key="nodejs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
    ],
    live: 'https://bextool.tech',
    details: false,
    projectDetailsPageSlug: '/projects/bextool',
    isWorking: true,
  },
  {
    title: 'TypeWing',
    description:
      'Up to eight people race to type the same text. A Socket.IO server keeps time and checks each player’s progress.',
    image: '/project/typewing.webp',
    link: 'https://type-wing.vercel.app',
    github: 'https://github.com/Abhiraj35/TypeWing',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'React.js', icon: <ReactIcon key="react" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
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
      'Separate agents research a topic, draft an article and adapt it into a newsletter and social posts.',
    image: '/project/inkhive.webp',
    link: 'https://ink-hive-pearl.vercel.app',
    github: 'https://github.com/Abhiraj35/InkHive',
    technologies: [
      { name: 'Next.js', icon: <NextJs key="nextjs" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
      { name: 'Convex', icon: <ConvexLogo key="convex" /> },
    ],
    live: 'https://ink-hive-pearl.vercel.app',
    details: false,
    projectDetailsPageSlug: '/projects/inkhive',
    isWorking: true,
  },
  {
    title: 'Flux',
    description:
      'Join a private chat with a room ID. Rooms use Redis and expire after ten minutes.',
    image: '/project/flux.webp',
    link: 'https://flux-chat-app.vercel.app',
    github: 'https://github.com/Abhiraj35/Real-time-chat-app',
    technologies: [
      { name: 'Bun.js', icon: <Bun key="bun" /> },
      { name: 'TypeScript', icon: <TypeScript key="typescript" /> },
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
    ],
    live: 'https://git-tutorials.netlify.app',
    details: false,
    projectDetailsPageSlug: '/projects/GitTutorial',
    isWorking: true,
  },
];
