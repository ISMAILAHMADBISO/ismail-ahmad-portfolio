import type { Project } from '../shared/types';

const NOW_ISO = '2026-01-15T00:00:00.000Z';

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: 'proj_agroguard',
    title: 'AgroGuard',
    slug: 'agroguard',
    description:
      'An AI-powered IoT smart agriculture initiative focused on helping farmers monitor agricultural conditions and make informed farming decisions.',
    overview:
      'Founded to bring practical, affordable precision agriculture tools to smallholder farmers. Combines ESP32 microcontroller hardware and environmental sensors with AI crop disease research, crop recommendation approaches, and digital farm monitoring dashboards.',
    category: 'AI, IoT & Smart Agriculture',
    filterGroup: 'IoT & Hardware',
    role: 'Founder, AI/ML Engineer and Backend Engineer',
    highlights: [
      'IoT agricultural monitoring',
      'ESP32 hardware integration',
      'Soil and environmental sensor integration',
      'Crop disease detection research',
      'Crop recommendation approaches',
      'Agricultural data visualization',
      'Digital farm monitoring',
    ],
    technologies: ['Python', 'ESP32', 'IoT Sensors', 'Machine Learning', 'Computer Vision', 'REST APIs'],
    image: '/assets/aistudio/image_500cb8e3.png',
    visualVariant: 'agroguard',
    liveUrl: 'https://agroguard.tech',
    githubUrl: null,
    featured: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_resume_screening',
    title: 'AI Resume Screening, Scoring & Job Matching System',
    slug: 'ai-resume-screening-job-matching',
    description:
      'An AI-powered application designed to assess resumes, evaluate candidate profiles, and support job matching through text processing and feature-based analysis.',
    overview:
      'Built to streamline technical recruitment and candidate shortlisting. Processes unstructured resume documents via NLP pipelines, evaluates English proficiency and skill alignment, ranks candidate profiles against role requirements, and persists structured evaluation records in PostgreSQL via a FastAPI backend.',
    category: 'AI, NLP & Backend Development',
    filterGroup: 'AI & ML',
    role: 'AI/ML Engineer and Python Backend Developer',
    highlights: [
      'Resume processing',
      'NLP text analysis',
      'Candidate ranking',
      'English proficiency evaluation',
      'Backend API development',
      'PostgreSQL integration',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'NLP', 'Feature Engineering'],
    image: '/src/assets/images/project_resume_ai_1795286178358.jpg',
    visualVariant: 'resume-ai',
    liveUrl: null,
    githubUrl: null,
    featured: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_samaru_waste',
    title: 'Samaru Waste',
    slug: 'samaru-waste',
    description:
      'A digital waste management and recycling platform designed to encourage responsible waste disposal and community participation.',
    overview:
      'A community environmental sustainability platform built for accessible waste reporting and recycling coordination. Integrates digital web interfaces with USSD reporting concepts for low connectivity areas and Cardano blockchain verification concepts for transparent collection records.',
    category: 'Software Development & Sustainability',
    filterGroup: 'Software & Web',
    role: 'Software Developer',
    highlights: [
      'Digital waste management',
      'Recycling participation',
      'USSD reporting concepts',
      'Cardano blockchain verification concept',
      'Community engagement',
    ],
    technologies: ['TypeScript', 'React', 'Next.js', 'USSD Concepts', 'Cardano Concepts'],
    image: '/assets/aistudio/image_4f0c7f9c.png',
    visualVariant: 'samaru-waste',
    liveUrl: 'https://samaru-waste.vercel.app/',
    githubUrl: null,
    featured: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_safetrack',
    title: 'SafeTrack',
    slug: 'safetrack',
    description:
      'A GPS-based personal safety application featuring location tracking and emergency notification capabilities.',
    overview:
      'Designed to provide rapid personal safety alerts during emergencies. Captures current geographic coordinates via device GPS, manages trusted emergency contacts using local device storage, and triggers SOS alert workflows with SMS and WhatsApp notification options.',
    category: 'Software Development & GPS Applications',
    filterGroup: 'Software & Web',
    role: 'Software Developer',
    highlights: [
      'GPS location integration',
      'Emergency contact management',
      'SOS notification functionality',
      'SMS and WhatsApp notification options',
      'Local device storage',
    ],
    technologies: ['TypeScript', 'JavaScript', 'GPS Geolocation', 'Web APIs', 'Vercel'],
    image: '/src/assets/images/project_safetrack_1795286178077.jpg',
    visualVariant: 'safetrack',
    liveUrl: 'https://track-me-five.vercel.app/',
    githubUrl: null,
    featured: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_mcare',
    title: 'M-Care',
    slug: 'm-care',
    description:
      'A digital pharmacy management platform designed to support pharmacy operations through technology.',
    overview:
      'A software solution tailored to modernize healthcare administration and daily pharmacy workflows. Applies clean software engineering principles to improve operational efficiency and digital accessibility.',
    category: 'Software Development & Healthcare Technology',
    filterGroup: 'Software & Web',
    role: 'Software Developer',
    highlights: [
      'Digital pharmacy management solution',
      'Healthcare administration workflows',
      'Operational efficiency support',
      'Accessible web interface',
    ],
    technologies: ['TypeScript', 'React', 'Web Application', 'Healthcare Tech'],
    image: '/assets/aistudio/image_dc1fe887.png',
    visualVariant: 'mcare',
    liveUrl: 'https://mcare.com.ng/',
    githubUrl: null,
    featured: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_mikfah',
    title: 'MIKFAH TECH LTD',
    slug: 'mikfah-tech-ltd',
    description:
      'A technology and engineering company providing services across software, AI, IoT, embedded systems, solar energy, CCTV, fiber optics, and smart automation.',
    overview:
      'Established the digital platform and service showcase for MIKFAH TECH LTD, presenting engineering capabilities spanning smart home automation, IoT hardware, solar installations, fiber optics, CCTV security, and custom software development.',
    category: 'Business Technology & Software Engineering',
    filterGroup: 'Software & Web',
    role: 'Founder and Technical Project Lead',
    highlights: [
      'Engineering service showcase',
      'IoT, solar energy & smart automation services',
      'Embedded systems & fiber optics portfolio',
      'Business inquiry & contact channels',
    ],
    technologies: ['TypeScript', 'Web Engineering', 'IoT Systems', 'Embedded Systems', 'Vercel'],
    image: '/assets/aistudio/image_c8f23c5c.png',
    visualVariant: 'mikfah',
    liveUrl: 'https://mikfah-tech-web.vercel.app/',
    githubUrl: null,
    featured: true,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_msme_analytics',
    title: 'MSME Analytics Tool',
    slug: 'msme-analytics-tool',
    description:
      'A business analytics tool designed to process business metrics, generate visualizations, and support data-driven decision-making.',
    overview:
      'Built for micro, small, and medium enterprises to process operational and financial datasets, generate clean visual summaries, and explore machine learning approaches for analyzing business performance.',
    category: 'Data Science & Analytics',
    filterGroup: 'Data Science',
    role: 'Python Developer and Data Analyst',
    highlights: [
      'Business metric processing',
      'Data visualization generation',
      'Exploratory performance analysis',
      'Business decision support',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Data Visualization', 'Machine Learning'],
    image: '',
    visualVariant: 'msme-analytics',
    liveUrl: null,
    githubUrl: null,
    featured: false,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_music_rec',
    title: 'Music Recommendation System',
    slug: 'music-recommendation-system',
    description:
      'A Python-based recommendation system using similarity scoring and user preference patterns to recommend relevant music.',
    overview:
      'Applies vector similarity scoring and exploratory data analysis on audio and preference datasets to surface personalized music recommendations in Python.',
    category: 'Machine Learning',
    filterGroup: 'AI & ML',
    role: 'Python Developer',
    highlights: [
      'Similarity scoring engine',
      'User preference pattern analysis',
      'Personalized content discovery',
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Similarity Scoring'],
    image: '',
    visualVariant: 'music-rec',
    liveUrl: null,
    githubUrl: null,
    featured: false,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_data_dashboards',
    title: 'Data Visualization & Analytics Dashboards',
    slug: 'data-visualization-analytics-dashboards',
    description:
      'Python-based dashboards designed to explore datasets, visualize information, and communicate analytical findings.',
    overview:
      'Interactive analytical dashboards built to clean raw datasets, run exploratory data analysis (EDA), uncover statistical trends, and communicate actionable findings visually.',
    category: 'Data Science',
    filterGroup: 'Data Science',
    role: 'Python Developer and Data Analyst',
    highlights: [
      'Dataset exploration and cleaning',
      'Statistical trend identification',
      'Visual communication of insights',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'EDA', 'Statistical Analysis'],
    image: '',
    visualVariant: 'data-dashboards',
    liveUrl: null,
    githubUrl: null,
    featured: false,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
  {
    id: 'proj_java_learning',
    title: 'Java Learning Platform',
    slug: 'java-learning-platform',
    description:
      'An interactive learning platform focused on helping users learn Java programming.',
    overview:
      'A web education technology platform structured to help learners study and practice Java programming concepts online.',
    category: 'Education Technology',
    filterGroup: 'Software & Web',
    role: 'Software Developer',
    highlights: [
      'Interactive Java learning interface',
      'Structured programming curriculum delivery',
      'Web accessible educational experience',
    ],
    technologies: ['JavaScript', 'TypeScript', 'Web Platform', 'EdTech', 'Vercel'],
    image: '/assets/aistudio/image_a1b136c3.png',
    visualVariant: 'java-learning',
    liveUrl: 'https://java-learning-platform-nine.vercel.app/',
    githubUrl: null,
    featured: false,
    createdAt: NOW_ISO,
    updatedAt: NOW_ISO,
  },
];

export function filterProjectsLocally(filters: { category?: string; q?: string }): Project[] {
  return PORTFOLIO_PROJECTS.filter((project) => {
    if (filters.category && filters.category !== 'All') {
      const catLower = filters.category.toLowerCase();
      if (
        project.filterGroup.toLowerCase() !== catLower &&
        !project.category.toLowerCase().includes(catLower)
      ) {
        return false;
      }
    }
    if (filters.q) {
      const needle = filters.q.toLowerCase();
      const haystack = [
        project.title,
        project.description,
        project.category,
        project.role,
        ...project.technologies,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(needle)) {
        return false;
      }
    }
    return true;
  });
}
