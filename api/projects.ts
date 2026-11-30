import { listProjects } from '../server/db';
import { projectQuerySchema } from '../src/shared/validation';

interface VercelRequest {
  method?: string;
  query: Record<string, string | string[] | undefined>;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

function firstQueryValue(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const parsed = projectQuerySchema.safeParse({
    category: firstQueryValue(req.query.category),
    q: firstQueryValue(req.query.q),
    featured: firstQueryValue(req.query.featured),
  });

  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid query parameters.' });
    return;
  }

  try {
    const projects = await listProjects({
      category: parsed.data.category,
      q: parsed.data.q,
      featured:
        parsed.data.featured === 'true'
          ? true
          : parsed.data.featured === 'false'
            ? false
            : undefined,
    });
    res.status(200).json({ projects });
  } catch (error) {
    console.error('Vercel /api/projects error:', error);
    res.status(500).json({ error: 'Unable to load projects at this time.' });
  }
}
