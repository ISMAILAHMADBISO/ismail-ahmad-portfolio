export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  overview: string;
  category: string;
  filterGroup: 'AI & ML' | 'Software & Web' | 'Data Science' | 'IoT & Hardware';
  role: string;
  highlights: string[];
  technologies: string[];
  image: string;
  visualVariant:
    | 'agroguard'
    | 'resume-ai'
    | 'samaru-waste'
    | 'safetrack'
    | 'mcare'
    | 'mikfah'
    | 'msme-analytics'
    | 'music-rec'
    | 'data-dashboards'
    | 'java-learning';
  liveUrl: string | null;
  githubUrl: string | null;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  id: string;
  storageMode: 'postgres' | 'preview-memory';
  emailMode: 'live' | 'preview';
}

export interface ApiErrorResponse {
  error: string;
  details?: Record<string, string[]>;
}
