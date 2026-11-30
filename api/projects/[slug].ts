import { getProjectBySlug } from '../../server/db';

interface VercelRequest {
  method?: string;
  query: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const rawSlug = req.query.slug;
  const slug = String(Array.isArray(rawSlug) ? rawSlug[0] : rawSlug || '').trim();

  if (!slug || slug.length > 120) {
    res.status(400).json({ error: 'Invalid project identifier.' });
    return;
  }

  try {
    const project = await getProjectBySlug(slug);
    if (!project) {
      res.status(404).json({ error: 'Project not found.' });
      return;
    }
    res.status(200).json({ project });
  } catch (error) {
    console.error('Vercel /api/projects/[slug] error:', error);
    res.status(500).json({ error: 'Unable to load project details.' });
  }
}
