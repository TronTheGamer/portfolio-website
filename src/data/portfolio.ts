export interface ProfileData {
  name: string;
  tagline: string;
  summary: string;
  avatarUrl: string;
}

export interface EducationItem {
  id: number;
  degree: string;
  college: string;
  cgpa: string;
}

export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ProjectItem {
  id: number;
  title: string;
  imageUrl: string;
  description: string;
  techStack?: string[];
}

export const profileData: ProfileData = {
  name: 'Yaduraj Jagadeesan',
  tagline: 'Software Engineer | AI Enthusiast | Full-Stack Developer',
  summary:
    'A highly motivated and skilled software engineer with a passion for developing innovative solutions. Proficient in full-stack development, AI technologies, and cloud computing. Seeking challenging opportunities to leverage technical expertise and contribute to impactful projects.',
  avatarUrl: '/profile.jpg',
};

export const educationItems: EducationItem[] = [
  {
    id: 1,
    degree: 'Bachelors in Computer Science',
    college: 'University of Example',
    cgpa: '3.8',
  },
  {
    id: 2,
    degree: 'Masters in Data Science',
    college: 'Tech Institute',
    cgpa: '4.0',
  },
  {
    id: 3,
    degree: 'PhD in AI',
    college: 'Advanced Studies College',
    cgpa: '3.9',
  },
  {
    id: 4,
    degree: 'Associate Degree in Programming',
    college: 'Community College',
    cgpa: '3.5',
  },
  {
    id: 5,
    degree: 'Diploma in Software Engineering',
    college: 'Engineering Institute',
    cgpa: '3.7',
  },
  {
    id: 6,
    degree: 'Bachelors in Information Technology',
    college: 'Global Tech University',
    cgpa: '3.6',
  },
  {
    id: 7,
    degree: 'Masters in Cybersecurity',
    college: 'Cyber Security Academy',
    cgpa: '3.9',
  },
  {
    id: 8,
    degree: 'Certificate in Web Development',
    college: 'Online Learning Platform',
    cgpa: 'N/A',
  },
  {
    id: 9,
    degree: 'Bachelors in Electrical Engineering',
    college: 'Engineering University',
    cgpa: '3.7',
  },
  {
    id: 10,
    degree: 'Masters in Business Administration',
    college: 'Business School',
    cgpa: '3.8',
  },
];

export const experienceItems: ExperienceItem[] = [
  {
    id: 1,
    role: 'Full-Stack Software Engineer',
    company: 'Neon Systems Lab',
    period: '2024 – Present',
    location: 'Remote / Hybrid',
    highlights: [
      'Architected interactive Next.js & TypeScript web applications with real-time Canvas/WebGL visualizations.',
      'Designed scalable cloud APIs and AI-assisted workflows using Genkit and Firebase.',
      'Improved frontend Lighthouse performance and responsiveness across desktop and mobile viewports.',
    ],
  },
  {
    id: 2,
    role: 'AI & Backend Engineering Intern',
    company: 'Vertex Cloud Innovations',
    period: '2023 – 2024',
    location: 'Bengaluru, India',
    highlights: [
      'Built LLM-powered developer tooling and automated evaluation pipelines in Python and Node.js.',
      'Reduced API p95 latency by 35% through query caching and asynchronous task batching.',
    ],
  },
  {
    id: 3,
    role: 'Open-Source & Game UI Contributor',
    company: 'Independent Projects',
    period: '2022 – 2023',
    location: 'GitHub',
    highlights: [
      'Created custom 2D/2.5D physics sandboxes, interactive portfolios, and UI component libraries.',
      'Collaborated with distributed contributors on TypeScript, Tailwind CSS, and React accessibility.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'Project 1',
    imageUrl: 'https://picsum.photos/400/300',
    description: 'Description for project 1.',
  },
  {
    id: 2,
    title: 'Project 2',
    imageUrl: 'https://picsum.photos/401/300',
    description: 'Description for project 2.',
  },
  {
    id: 3,
    title: 'Project 3',
    imageUrl: 'https://picsum.photos/402/300',
    description: 'Description for project 3.',
  },
  {
    id: 4,
    title: 'Project 4',
    imageUrl: 'https://picsum.photos/403/300',
    description: 'Description for project 4.',
  },
  {
    id: 5,
    title: 'Project 5',
    imageUrl: 'https://picsum.photos/404/300',
    description: 'Description for project 5.',
  },
  {
    id: 6,
    title: 'Project 6',
    imageUrl: 'https://picsum.photos/405/300',
    description: 'Description for project 6.',
  },
  {
    id: 7,
    title: 'Project 7',
    imageUrl: 'https://picsum.photos/406/300',
    description: 'Description for project 7.',
  },
  {
    id: 8,
    title: 'Project 8',
    imageUrl: 'https://picsum.photos/407/300',
    description: 'Description for project 8.',
  },
  {
    id: 9,
    title: 'Project 9',
    imageUrl: 'https://picsum.photos/408/300',
    description: 'Description for project 9.',
  },
  {
    id: 10,
    title: 'Project 10',
    imageUrl: 'https://picsum.photos/409/300',
    description: 'Description for project 10.',
  },
];
