export interface AvailabilityConfig {
  showIndicator: boolean;
  availableForEmployment: boolean;
  employmentLabel: string;
  collaborationLabel: string;
}

const envAvailable =
  typeof import.meta !== 'undefined' &&
  import.meta.env?.VITE_AVAILABLE_FOR_HIRE === 'true';

export const AVAILABILITY_CONFIG: AvailabilityConfig = {
  showIndicator: true,
  availableForEmployment: envAvailable,
  employmentLabel: 'Available for Software Engineering & AI/ML Opportunities',
  collaborationLabel: 'Building AgroGuard, Open to Engineering Collaborations',
};

export const PROFILE_META = {
  name: 'Ismail Ahmad',
  title: 'AI/ML Engineer | Machine Learning | Backend Developer',
  location: 'Kaduna State, Nigeria',
  email: 'iamismailahmadbiso@gmail.com',
  phone: '+234 708 945 9265',
  headshotPath: '/assets/aistudio/ChatGPT_Image_Jul_27__2026__06_56_48_PM_7c7fea8b.png',
  cvDownloadUrl: '/assets/aistudio/Ismail_Ahmad_CV_f6a0cd07.pdf',
  cvStaticUrl: '/assets/aistudio/Ismail_Ahmad_CV_f6a0cd07.pdf',
  headline: 'Building Intelligent Software. Engineering Solutions for Real-World Problems.',
  heroDescription:
    "I'm a Computer Engineering student and software developer focused on building intelligent applications, scalable backend systems, and technology-driven solutions. My work spans AI/ML, backend development, data science, and IoT engineering.",
  aboutParagraphs: [
    "I'm Ismail Ahmad, a Computer Engineering student at Ahmadu Bello University, Zaria, Nigeria. I have a strong interest in software engineering, artificial intelligence, machine learning, and intelligent systems.",
    'My technical experience includes developing machine learning applications, backend systems, data-driven applications, and IoT solutions.',
    'I enjoy transforming ideas into functional products, solving practical problems through technology, and continuously improving my engineering skills.',
    'I am also the founder of AgroGuard, an agritech initiative focused on developing affordable smart farming technologies.',
  ],
};

export const FOCUS_AREAS = [
  {
    title: 'Artificial Intelligence & Machine Learning',
    description:
      'Designing predictive models, classification pipelines, and computer vision workflows using Scikit-learn, PyTorch, and TensorFlow.',
  },
  {
    title: 'Software & Web Platforms',
    description:
      'Developing practical software platforms and structured application integrations using TypeScript, Python, Node.js, and modern web tooling.',
  },
  {
    title: 'Backend Engineering',
    description:
      'Architecting RESTful services, database schemas, and model-serving APIs with FastAPI, Node.js, Rust, PostgreSQL, and server-side validation.',
  },
  {
    title: 'Data Science',
    description:
      'Turning raw operational and business datasets into actionable insights through Pandas, NumPy, exploratory analysis, and visualization.',
  },
  {
    title: 'IoT & Embedded Systems',
    description:
      'Integrating ESP32 microcontrollers, environmental and soil sensors, and GPS modules into connected software platforms.',
  },
  {
    title: 'Technology Entrepreneurship',
    description:
      'Leading product direction and engineering execution at AgroGuard and MIKFAH TECH LTD to solve practical regional challenges.',
  },
];

export interface SkillCategory {
  name: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Programming',
    items: ['Python', 'TypeScript', 'JavaScript', 'Rust', 'SQL'],
  },
  {
    name: 'AI & Machine Learning',
    items: [
      'Scikit-learn',
      'PyTorch',
      'TensorFlow',
      'Classification',
      'Regression',
      'Predictive Modelling',
      'Feature Engineering',
      'Computer Vision',
    ],
  },
  {
    name: 'NLP & Generative AI',
    items: [
      'Natural Language Processing',
      'LLMs',
      'Generative AI',
      'LangChain',
      'LangGraph',
      'OpenAI API',
      'RAG',
    ],
  },
  {
    name: 'Backend',
    items: ['Node.js', 'FastAPI', 'Next.js', 'REST APIs', 'API Integration', 'Backend Development'],
  },
  {
    name: 'Databases',
    items: ['PostgreSQL', 'MongoDB', 'Firebase'],
  },
  {
    name: 'Data Science',
    items: [
      'Pandas',
      'NumPy',
      'Data Cleaning',
      'Exploratory Data Analysis',
      'Statistical Analysis',
      'Data Visualization',
    ],
  },
  {
    name: 'Tools',
    items: ['Git', 'GitHub', 'Jupyter Notebook', 'Google Colab', 'Arduino IDE'],
  },
  {
    name: 'Cloud & Deployment',
    items: ['AWS', 'Vercel'],
  },
  {
    name: 'Embedded Systems',
    items: ['IoT', 'ESP32', 'Arduino', 'Sensor Integration', 'GPS Integration'],
  },
];

export const EXPERIENCE_ITEMS = [
  {
    role: 'AI/ML Intern',
    organization: 'Cognifyz Technologies, India',
    period: 'October 2024 to March 2025',
    responsibilities: [
      'Developed a text vectorization module for converting textual data into numerical features for machine learning tasks.',
      'Built a rating prediction model to analyze and predict ratings from sample datasets.',
      'Developed a cuisine classification model using ingredient and recipe text data.',
      'Applied data preprocessing and feature engineering techniques.',
      'Explored image generation and text-to-image applications through Python prototypes.',
      'Completed practical machine learning and Python development tasks.',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Founder & CEO, AgroGuard',
    detail: 'Leading the development of agricultural monitoring solutions using AI and IoT.',
  },
  {
    title: 'Campus Ambassador, Young Innovators of Nigeria',
    detail: 'Representing student technology innovation and entrepreneurial initiatives on campus.',
  },
  {
    title: 'iHatch Startup Incubation Cohort 5',
    detail: 'Selected participant in the startup incubation programme supported by ONDI, NITDA and JICA.',
  },
  {
    title: 'Young African Bootcamp 2024 & UNDP Incubation Program',
    detail:
      'Selected among the top 30 participants from over 200 applicants in 2024; progressed into the UNDP Incubation Program in 2025.',
  },
  {
    title: 'PIOC / Professor Ogundipe Innovative Challenge 2025',
    detail: 'Recognized among the Top 10 innovators at the University of Lagos.',
  },
  {
    title: 'NICOMSAT Satellite Week 2026',
    detail: 'Recognized among the Top 10 innovation pitch participants/winners in Abuja.',
  },
  {
    title: 'Data Science Nigeria AI Bootcamp 2024',
    detail: 'Participated through a hub partner.',
  },
  {
    title: 'NextGen Innovation Challenge Grand Finale, London',
    detail: 'Selected finalist representing technical innovation at the international grand finale.',
  },
];

export const EDUCATION_ITEMS = [
  {
    degree: 'Bachelor of Engineering (B.Eng.) in Computer Engineering',
    institution: 'Ahmadu Bello University, Zaria, Nigeria',
    status: '400 Level, Expected Graduation: 2028',
    coursework: [
      'Machine Learning',
      'Data Science',
      'Data Structures',
      'Digital Systems',
      'Computer Engineering',
    ],
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Iya Abubakar Institute of Computing and ICT, Ahmadu Bello University',
    status: 'Completed',
    coursework: [],
  },
];

export const PROFESSIONAL_PROFILES = [
  {
    name: 'GitHub',
    category: 'Source Code & Repositories',
    url: 'https://github.com/ISMAILAHMADBISO',
    handle: 'ISMAILAHMADBISO',
  },
  {
    name: 'LinkedIn',
    category: 'Professional Network',
    url: 'https://www.linkedin.com/in/ismail-ahmad-417147271',
    handle: 'ismail-ahmad-417147271',
  },
  {
    name: 'Upwork',
    category: 'Freelance Engineering',
    url: 'https://www.upwork.com/freelancers/~01467ebfe53d072b19',
    handle: 'Freelancer Profile',
  },
  {
    name: 'AgroGuard',
    category: 'AI & IoT Smart Agriculture',
    url: 'https://agroguard.tech',
    handle: 'agroguard.tech',
  },
  {
    name: 'MIKFAH TECH LTD',
    category: 'Technology & Engineering',
    url: 'https://mikfah-tech-web.vercel.app/',
    handle: 'mikfah-tech-web.vercel.app',
  },
  {
    name: 'M-Care',
    category: 'Healthcare Technology',
    url: 'https://mcare.com.ng/',
    handle: 'mcare.com.ng',
  },
  {
    name: 'Samaru Waste',
    category: 'Sustainability Platform',
    url: 'https://samaru-waste.vercel.app/',
    handle: 'samaru-waste.vercel.app',
  },
  {
    name: 'SafeTrack',
    category: 'Personal Safety & GPS',
    url: 'https://track-me-five.vercel.app/',
    handle: 'track-me-five.vercel.app',
  },
  {
    name: 'Java Learning Platform',
    category: 'Education Technology',
    url: 'https://java-learning-platform-nine.vercel.app/',
    handle: 'java-learning-platform-nine.vercel.app',
  },
];
