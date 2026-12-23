export type SkillLevel = 'Beginner' | 'Working Knowledge' | 'Intermediate';

export interface SkillItem {
  name: string;
  /** Leave undefined until you confirm your exact proficiency level — no percentages or guessed ratings are displayed. */
  level?: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  iconKey: 'code' | 'layout' | 'server' | 'database' | 'wrench' | 'cloud';
  accent: 'violet' | 'cyan';
  items: SkillItem[];
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  shortLabel: string;
  caption: string;
  alt: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  shortLabel: string;
  category: 'Full-Stack' | 'In Development' | 'Hackathon Prototype';
  status: string;
  statusTone: 'green' | 'violet' | 'cyan';
  description: string;
  descriptionParagraphs?: string[];
  problemSolved?: string;
  role?: string;
  highlightsLabel: string;
  highlights: string[];
  proposedFeatures?: string[];
  disclaimer?: string;
  technologies: string[];
  deployment?: {
    frontend?: string;
    backend?: string;
  };
  metaTag?: string;
  /** Multiple real project screenshots rendered as an interactive gallery. */
  screenshots?: ProjectScreenshot[];
  /** Drop real project screenshots into /public/projects/ and set the path here. When null, bespoke coded UI preview illustrations render automatically. */
  screenshotUrl: string | null;
  /** Set exact verified URLs only. Leave null to avoid fabricated links. */
  liveUrl: string | null;
  repoUrl: string | null;
  previewKind: 'elibrary' | 'medreach' | 'landslide';
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  role: string;
  kind: string;
  description: string;
  technologies: string[];
  /** Leave null until exact dates are confirmed. */
  period: string | null;
  accent: 'violet' | 'cyan' | 'green';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  status: string;
  cgpa: string;
  location: string;
  /** Leave null until exact years are confirmed. */
  period: string | null;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string | null;
  imageUrl: string | null;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: string;
  description: string;
  iconKey: 'rocket' | 'users' | 'presentation' | 'code';
}

export interface FocusItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'layers' | 'hammer' | 'terminal' | 'compass' | 'briefcase';
}

/**
 * Centralized Portfolio Content Configuration
 * ------------------------------------------------------------------
 * Update your personal photograph, PDF resume, email, phone, verified
 * project links, skill proficiency labels, and certifications right here.
 * No personal facts, fake metrics, or mock URLs are invented.
 */
export const portfolioConfig = {
  personal: {
    fullName: 'Vedant Subhash Barde',
    displayName: 'Vedant Barde',
    initials: 'VB',
    roleTitle: 'Aspiring Full-Stack Developer',
    availabilityBadge: 'OPEN TO PAID INTERNSHIP OPPORTUNITIES',
    heroHeadline:
      'Aspiring Full-Stack Developer | B.Tech CSE Student | Building Practical Web Applications',
    heroIntro:
      "I'm a Computer Science and Engineering student passionate about software development and building practical digital solutions. I enjoy working with modern web technologies, exploring new tools, and transforming ideas into useful applications. I believe in learning by building and continuously improving my technical skills.",
    location: 'Amravati, Maharashtra, India',
    shortLocation: 'Amravati, India',
    tagline: 'Aspiring Full-Stack Developer • Building Practical Web Applications',
    /**
     * Place your real photograph in `public/profile.jpg` (or `.webp`/`.png`)
     * and set `profileImageUrl: '/profile.jpg'`.
     * Left null because no real photograph was uploaded to the workspace.
     */
    profileImageUrl: null as string | null,
    profileImageAlt: 'Portrait of Vedant Subhash Barde, Aspiring Full-Stack Developer',
  },

  socials: {
    github: 'https://github.com/vedantbarde91-rgb',
    linkedin: 'https://www.linkedin.com/in/vedant-barde-136424324/',
  },

  contact: {
    /** Replace null with your confirmed email address (e.g. 'yourname@example.com'). */
    email: null as string | null,
    emailPlaceholder: 'Email pending confirmation',
    /** Replace null with your confirmed phone number if you want it publicly displayed. */
    phone: null as string | null,
    /** Configure VITE_CONTACT_ENDPOINT in `.env` (Formspree, Web3Forms, or `/api/contact`). */
    endpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '',
    intro:
      "Have an interesting project, internship opportunity, or collaboration idea? I'd love to connect and discuss how we can build something meaningful together.",
  },

  resume: {
    /**
     * Place your actual PDF resume in `public/Vedant_Barde_Resume.pdf`
     * and set `url: '/Vedant_Barde_Resume.pdf'`.
     */
    url: null as string | null,
    downloadFileName: 'Vedant_Barde_Resume.pdf',
  },

  about: {
    paragraphs: [
      "I'm Vedant Barde, a B.Tech Computer Science and Engineering student at P. R. Pote Patil College of Engineering & Management, Amravati.",
      "I'm interested in full-stack development and building practical software applications. I have worked on projects involving React, Node.js, Express.js, and PostgreSQL, gaining practical exposure to frontend development, backend development, database integration, and application deployment.",
      'I enjoy collaborating on technical projects, exploring new technologies, and solving real-world problems through software.',
      'My current focus is strengthening my programming and development skills, building a stronger project portfolio, and securing a paid software development internship.',
    ],
    quickFacts: [
      { label: 'Degree', value: 'B.Tech CSE' },
      { label: 'Semester', value: '6th' },
      { label: 'CGPA', value: '8.2' },
      { label: 'Location', value: 'Amravati, India' },
      { label: 'Career Interest', value: 'Software Development' },
    ],
    techTags: [
      'React.js',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Drizzle ORM',
      'Tailwind CSS',
      'Python',
      'SQL',
      'REST APIs',
      'Git & GitHub',
    ],
  },

  skills: [
    {
      id: 'languages',
      title: 'Programming Languages',
      shortLabel: 'A',
      iconKey: 'code',
      accent: 'violet',
      items: [{ name: 'JavaScript' }, { name: 'Python' }, { name: 'SQL' }],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      shortLabel: 'B',
      iconKey: 'layout',
      accent: 'cyan',
      items: [
        { name: 'HTML5' },
        { name: 'CSS3' },
        { name: 'JavaScript' },
        { name: 'React.js' },
        { name: 'Tailwind CSS' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      shortLabel: 'C',
      iconKey: 'server',
      accent: 'violet',
      items: [{ name: 'Node.js' }, { name: 'Express.js' }, { name: 'REST APIs' }],
    },
    {
      id: 'database',
      title: 'Database Management',
      shortLabel: 'D',
      iconKey: 'database',
      accent: 'cyan',
      items: [
        { name: 'PostgreSQL' },
        { name: 'MySQL' },
        { name: 'Database design & integration' },
      ],
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      shortLabel: 'E',
      iconKey: 'wrench',
      accent: 'violet',
      items: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'VS Code' },
        { name: 'Postman' },
      ],
    },
    {
      id: 'deployment',
      title: 'Deployment & Platforms',
      shortLabel: 'F',
      iconKey: 'cloud',
      accent: 'cyan',
      items: [{ name: 'Netlify' }, { name: 'Render' }],
    },
  ] as SkillCategory[],

  projects: [
    {
      id: 'e-library-portal',
      slug: 'e-library-portal',
      title: 'E-Library Portal',
      subtitle: 'Digital Library Management System',
      shortLabel: 'Full-Stack Project',
      category: 'Full-Stack',
      status: 'Featured Project',
      statusTone: 'green',
      description:
        'Designed and developed a web-based E-Library Portal to provide users with easy access to digital educational resources.',
      descriptionParagraphs: [
        'Designed and developed a web-based E-Library Portal to provide users with easy access to digital educational resources.',
        'The platform provides a centralized system for managing, organizing, viewing and downloading digital books and documents.',
      ],
      role: "Digital Library Module Lead – responsible for leading the module's development and implementation.",
      highlightsLabel: 'Key Features',
      highlights: [
        'Secure Admin and User Login.',
        'Admin Dashboard for uploading and managing books and documents.',
        'Categorized digital book collections.',
        'User access to view and download resources.',
        'Download History Tracking.',
        'Organized educational resources for students and competitive exam preparation.',
      ],
      technologies: ['React.js', 'Node.js', 'PostgreSQL'],
      metaTag: 'Digital Library Module Lead',
      screenshots: [
        {
          src: `${import.meta.env.BASE_URL}projects/e-library/homepage.png`,
          title: 'E-Library Homepage',
          shortLabel: 'Homepage',
          caption:
            'Main homepage providing access to digital books, educational resources and library categories.',
          alt: 'E-Library Portal homepage showing the search bar, category cards for Literature & History, Competitive Exams, and Academic & Textbooks, and latest updates.',
        },
        {
          src: `${import.meta.env.BASE_URL}projects/e-library/admin-dashboard.jpeg`,
          title: 'Admin Dashboard',
          shortLabel: 'Admin Dashboard',
          caption:
            'Admin interface for uploading, managing and organizing books and documents.',
          alt: 'E-Library Portal admin dashboard showing system overview, top categories, management sidebar, category distribution chart, and live system logs.',
        },
        {
          src: `${import.meta.env.BASE_URL}projects/e-library/login-register.png`,
          title: 'User Login & Registration Interface',
          shortLabel: 'Login & Register',
          caption: 'Secure login and registration interface for users.',
          alt: 'E-Library Portal member login and registration interface with email and password sign-in form and create account link.',
        },
        {
          src: `${import.meta.env.BASE_URL}projects/e-library/book-collection.png`,
          title: 'Book Collection & Categories',
          shortLabel: 'Book Collection',
          caption:
            'Organized collection of digital books with multiple categories.',
          alt: 'E-Library Portal book collection view showing category filters, language filters, and digital books with read and download options.',
        },
      ],
      screenshotUrl: null,
      liveUrl: null,
      repoUrl: null,
      previewKind: 'elibrary',
      featured: true,
    },
    {
      id: 'medreach-ai',
      slug: 'medreach-ai',
      title: 'MedReach AI',
      subtitle: 'Healthcare Mini Project',
      shortLabel: 'Academic Mini Project',
      category: 'In Development',
      status: 'In Development',
      statusTone: 'violet',
      description:
        'A healthcare-focused web application developed as a mini project, combining a React frontend with a Node.js and Express backend.',
      problemSolved:
        'Building a structured, authenticated full-stack foundation for a healthcare-focused academic mini project with secure user access and relational data storage.',
      highlightsLabel: 'Confirmed Stack & Foundation',
      highlights: [
        'React.js frontend application structure',
        'Node.js & Express.js backend service',
        'PostgreSQL database integration',
        'JWT Authentication & bcrypt password hashing',
      ],
      disclaimer:
        'Healthcare workflows are actively in development. No medical diagnosis, clinical recommendations, or hospital services are claimed at this stage.',
      technologies: [
        'React.js',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'JWT Authentication',
        'bcrypt',
      ],
      metaTag: 'Active Mini Project',
      screenshotUrl: null,
      liveUrl: null,
      repoUrl: null,
      previewKind: 'medreach',
    },
    {
      id: 'ner-landslide-ews',
      slug: 'ner-landslide-early-warning-system',
      title: 'NER Landslide Early Warning System',
      subtitle: 'AI-Powered Landslide Risk Monitoring and Early Warning System',
      shortLabel: 'Hackathon Prototype',
      category: 'Hackathon Prototype',
      status: 'Hackathon Prototype',
      statusTone: 'cyan',
      description:
        'A hackathon project focused on developing an AI-driven early warning and landslide risk monitoring solution for the North Eastern Region of India.',
      problemSolved:
        'Addressing SIH 2026 Problem Statement PS 26001 for the Ministry of Development of North Eastern Region (MDoNER): improving visibility into terrain, weather, and historical landslide risk across vulnerable areas.',
      highlightsLabel: 'Confirmed Prototype Scope',
      highlights: [
        'SIH 2026 — Problem Statement PS 26001',
        'Ministry of Development of North Eastern Region (MDoNER)',
        'Focused on early warning & risk monitoring workflow planning',
      ],
      proposedFeatures: [
        'Village-level risk monitoring',
        'Weather information integration',
        'Historical landslide information',
        'Elevation and geographical data',
        'District-level risk summaries',
        'Risk prediction',
        'Warning and reporting dashboard',
      ],
      disclaimer:
        'Prototype in development for SIH 2026. Proposed target modules are separated above from confirmed prototype scope.',
      technologies: ['SIH 2026', 'PS 26001', 'MDoNER'],
      metaTag: 'SIH 2026 • PS 26001 • MDoNER',
      screenshotUrl: null,
      liveUrl: null,
      repoUrl: null,
      previewKind: 'landslide',
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 'exp-elibrary',
      title: 'AMC E-Library Portal',
      role: 'Digital Library Group Leader',
      kind: 'Academic Project (CEP)',
      description:
        'Worked as the Digital Library group leader in a 10-member college CEP team. Contributed to developing and presenting a digital library solution, coordinating project activities, and working on a practical web application.',
      technologies: ['React.js', 'Node.js', 'PostgreSQL', 'Drizzle ORM', 'Netlify', 'Render'],
      period: null,
      accent: 'green',
    },
    {
      id: 'exp-medreach',
      title: 'MedReach AI',
      role: 'Frontend & Backend Contributor',
      kind: 'Academic Mini Project',
      description:
        'Contributing to frontend development and backend implementation of a healthcare-focused application using modern web technologies.',
      technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'bcrypt'],
      period: null,
      accent: 'violet',
    },
    {
      id: 'exp-sih',
      title: 'SIH 2026 — Hackathon Project',
      role: 'Participant • Prototype Development',
      kind: 'Smart India Hackathon',
      description:
        'Participating in developing a prototype for AI-powered landslide risk monitoring and early warning for the North Eastern Region (PS 26001, MDoNER).',
      technologies: ['SIH 2026', 'PS 26001', 'MDoNER'],
      period: null,
      accent: 'cyan',
    },
  ] as ExperienceItem[],

  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech – Computer Science and Engineering',
      institution: 'P. R. Pote Patil College of Engineering & Management, Amravati',
      status: '6th Semester',
      cgpa: '8.2',
      location: 'Amravati, Maharashtra, India',
      period: null,
    },
  ] as EducationItem[],

  /** Add only verified certificates you actually hold. */
  certifications: [] as CertificationItem[],

  learningHighlights: [
    'Full-Stack Web Development',
    'PostgreSQL & Relational Design',
    'REST APIs & Authentication',
    'Algorithmic Problem-Solving',
  ],

  achievements: [
    {
      id: 'ach-sih',
      title: 'SIH 2026 Project Participation',
      category: 'Hackathon',
      description:
        'Participating in developing the NER Landslide Early Warning System prototype under PS 26001 for the Ministry of Development of North Eastern Region (MDoNER).',
      iconKey: 'rocket',
    },
    {
      id: 'ach-cep-lead',
      title: 'Digital Library Group Leader',
      category: 'Leadership',
      description:
        'Led the Digital Library sub-group in a 10-member college Community Engagement Project (CEP) team, coordinating tasks and collaborative delivery.',
      iconKey: 'users',
    },
    {
      id: 'ach-presentation',
      title: 'Academic Project Presentation',
      category: 'Project Delivery',
      description:
        'Contributed to building and presenting the AMC E-Library Portal, a centralized web platform for educational books and learning resources.',
      iconKey: 'presentation',
    },
    {
      id: 'ach-fullstack',
      title: 'Consistent Hands-On Building',
      category: 'Technical Growth',
      description:
        'Actively strengthening skills across React.js, Node.js, Express.js, and PostgreSQL through practical academic and mini projects.',
      iconKey: 'code',
    },
  ] as AchievementItem[],

  currentFocus: [
    {
      id: 'focus-fullstack',
      title: 'Improving Full-Stack Development Skills',
      description:
        'Deepening practical command of modern React interfaces, Node.js/Express APIs, and relational PostgreSQL workflows.',
      iconKey: 'layers',
    },
    {
      id: 'focus-apps',
      title: 'Building Practical Web Applications',
      description:
        'Shipping cohesive, maintainable software projects that solve grounded, real-world problems rather than toy demos.',
      iconKey: 'hammer',
    },
    {
      id: 'focus-dsa',
      title: 'Strengthening Programming & Problem-Solving',
      description:
        'Building stronger coding fundamentals in JavaScript, Python, and SQL with cleaner logic and debugging habits.',
      iconKey: 'terminal',
    },
    {
      id: 'focus-practices',
      title: 'Learning Modern Software Practices',
      description:
        'Practicing structured Git workflows, API testing with Postman, environment security, and reliable deployment.',
      iconKey: 'compass',
    },
    {
      id: 'focus-internship',
      title: 'Preparing for Internship Opportunities',
      description:
        'Actively seeking a paid 7th-semester software development internship to contribute to a real engineering team.',
      iconKey: 'briefcase',
    },
  ] as FocusItem[],

  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],
} as const;
