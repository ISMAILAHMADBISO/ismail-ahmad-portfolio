import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { contactSchema, projectQuerySchema } from './src/shared/validation.ts';
import { getProjectBySlug, listProjects, saveContactMessage } from './server/db.ts';
import { sendContactEmail } from './server/email.ts';
import { INITIAL_PROJECTS } from './server/projectsData.ts';

const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = process.cwd();

// Simple sliding-window rate limiter per IP for /api/contact (max 5 requests per 15 min)
const contactRateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (contactRateLimitMap.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS,
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    contactRateLimitMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  contactRateLimitMap.set(ip, timestamps);
  return false;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // GET /api/projects
  app.get('/api/projects', async (req, res) => {
    const parsed = projectQuerySchema.safeParse({
      category: typeof req.query.category === 'string' ? req.query.category : undefined,
      q: typeof req.query.q === 'string' ? req.query.q : undefined,
      featured: typeof req.query.featured === 'string' ? req.query.featured : undefined,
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
      res.json({ projects });
    } catch (error) {
      console.error('Error fetching projects:', error);
      res.status(500).json({ error: 'Unable to load projects at this time.' });
    }
  });

  // GET /api/projects/:slug
  app.get('/api/projects/:slug', async (req, res) => {
    const slug = String(req.params.slug || '').trim();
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
      res.json({ project });
    } catch (error) {
      console.error('Error fetching project detail:', error);
      res.status(500).json({ error: 'Unable to load project details.' });
    }
  });

  // POST /api/contact
  app.post('/api/contact', async (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many messages sent recently. Please wait a few minutes and try again.',
      });
      return;
    }

    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Please check the form fields and try again.',
        details: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    const { name, email, subject, message } = parsed.data;

    try {
      const stored = await saveContactMessage({ name, email, subject, message });
      const emailResult = await sendContactEmail({ name, email, subject, message });

      res.status(201).json({
        success: true,
        id: stored.id,
        storageMode: stored.storageMode,
        emailMode: emailResult.emailMode,
        message: 'Thank you for reaching out. Your message has been received.',
      });
    } catch (error) {
      console.error('Contact submission error:', error);
      res.status(500).json({
        error: 'Unable to process your message right now. Please email iamismailahmadbiso@gmail.com directly.',
      });
    }
  });

  // Downloadable CV endpoint
  app.get('/api/resume/download', (_req, res) => {
    const cvPath = path.resolve(ROOT_DIR, 'public/assets/aistudio/Ismail_Ahmad_CV_f6a0cd07.pdf');
    if (!fs.existsSync(cvPath)) {
      res.status(404).json({ error: 'Resume file not found.' });
      return;
    }
    res.download(cvPath, 'Ismail_Ahmad_CV.pdf');
  });

  // Dynamic sitemap.xml & robots.txt
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL && !process.env.APP_URL.includes('MY_APP_URL')
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;

    const staticRoutes = ['', '/about', '/projects', '/experience', '/contact'];
    const projectRoutes = INITIAL_PROJECTS.map((p) => `/projects/${p.slug}`);
    const urls = [...staticRoutes, ...projectRoutes]
      .map(
        (route) => `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>monthly</changefreq>\n  </url>`,
      )
      .join('\n');

    res.header('Content-Type', 'application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`);
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL && !process.env.APP_URL.includes('MY_APP_URL')
        ? process.env.APP_URL.replace(/\/$/, '')
        : `${req.protocol}://${req.get('host')}`;

    res.header('Content-Type', 'text/plain');
    res.send(`User-agent: *\nAllow: /\nSitemap: ${baseUrl}/sitemap.xml\n`);
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(ROOT_DIR, 'dist');
    app.use('/src/assets', express.static(path.resolve(distDir, 'src/assets')));
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
