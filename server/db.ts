import { Pool } from 'pg';
import crypto from 'node:crypto';
import type { Project } from '../src/shared/types';
import { INITIAL_PROJECTS } from './projectsData';

interface ContactRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

const memoryMessages: ContactRecord[] = [];

let pool: Pool | null = null;
let schemaInitialized = false;

function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) {
    return null;
  }
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      ssl: process.env.DATABASE_URL.includes('localhost')
        ? false
        : { rejectUnauthorized: false },
    });
  }
  return pool;
}

async function ensurePostgresReady(db: Pool): Promise<void> {
  if (schemaInitialized) return;

  await db.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL,
      overview TEXT NOT NULL,
      category TEXT NOT NULL,
      filter_group TEXT NOT NULL,
      role TEXT NOT NULL,
      highlights TEXT[] NOT NULL DEFAULT '{}',
      technologies TEXT[] NOT NULL DEFAULT '{}',
      image TEXT NOT NULL DEFAULT '',
      visual_variant TEXT NOT NULL DEFAULT 'mikfah',
      live_url TEXT,
      github_url TEXT,
      featured BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
    CREATE INDEX IF NOT EXISTS idx_projects_filter_group ON projects(filter_group);
    CREATE INDEX IF NOT EXISTS idx_projects_featured ON projects(featured);
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  await db.query(`
    CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at ON contact_messages(created_at DESC);
  `);

  for (const project of INITIAL_PROJECTS) {
    await db.query(
      `
      INSERT INTO projects (
        id, title, slug, description, overview, category, filter_group,
        role, highlights, technologies, image, visual_variant,
        live_url, github_url, featured, created_at, updated_at
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
      ON CONFLICT (slug) DO UPDATE SET
        category = EXCLUDED.category,
        filter_group = EXCLUDED.filter_group,
        image = EXCLUDED.image,
        updated_at = NOW()
      `,
      [
        project.id,
        project.title,
        project.slug,
        project.description,
        project.overview,
        project.category,
        project.filterGroup,
        project.role,
        project.highlights,
        project.technologies,
        project.image,
        project.visualVariant,
        project.liveUrl,
        project.githubUrl,
        project.featured,
        project.createdAt,
        project.updatedAt,
      ],
    );
  }

  schemaInitialized = true;
}

function mapPgRowToProject(row: Record<string, unknown>): Project {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    description: String(row.description),
    overview: String(row.overview),
    category: String(row.category),
    filterGroup: row.filter_group as Project['filterGroup'],
    role: String(row.role),
    highlights: Array.isArray(row.highlights) ? row.highlights.map(String) : [],
    technologies: Array.isArray(row.technologies) ? row.technologies.map(String) : [],
    image: String(row.image ?? ''),
    visualVariant: (row.visual_variant as Project['visualVariant']) ?? 'mikfah',
    liveUrl: row.live_url ? String(row.live_url) : null,
    githubUrl: row.github_url ? String(row.github_url) : null,
    featured: Boolean(row.featured),
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString(),
  };
}

export async function listProjects(filters: {
  category?: string;
  q?: string;
  featured?: boolean;
}): Promise<Project[]> {
  const db = getPool();

  if (db) {
    try {
      await ensurePostgresReady(db);
      const conditions: string[] = [];
      const params: unknown[] = [];

      if (filters.category && filters.category !== 'All') {
        params.push(filters.category);
        conditions.push(`(filter_group = $${params.length} OR category ILIKE $${params.length})`);
      }

      if (typeof filters.featured === 'boolean') {
        params.push(filters.featured);
        conditions.push(`featured = $${params.length}`);
      }

      if (filters.q) {
        params.push(`%${filters.q}%`);
        const idx = params.length;
        conditions.push(
          `(title ILIKE $${idx} OR description ILIKE $${idx} OR category ILIKE $${idx} OR array_to_string(technologies, ' ') ILIKE $${idx})`,
        );
      }

      const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
      const result = await db.query(
        `SELECT * FROM projects ${whereClause} ORDER BY featured DESC, id ASC`,
        params,
      );
      return result.rows.map(mapPgRowToProject);
    } catch (error) {
      console.error('PostgreSQL query error in listProjects, falling back to canonical dataset:', error);
    }
  }

  return INITIAL_PROJECTS.filter((project) => {
    if (filters.category && filters.category !== 'All') {
      const catLower = filters.category.toLowerCase();
      if (
        project.filterGroup.toLowerCase() !== catLower &&
        !project.category.toLowerCase().includes(catLower)
      ) {
        return false;
      }
    }
    if (typeof filters.featured === 'boolean' && project.featured !== filters.featured) {
      return false;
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

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const db = getPool();

  if (db) {
    try {
      await ensurePostgresReady(db);
      const result = await db.query('SELECT * FROM projects WHERE slug = $1 LIMIT 1', [slug]);
      if (result.rows.length > 0) {
        return mapPgRowToProject(result.rows[0]);
      }
      return null;
    } catch (error) {
      console.error('PostgreSQL query error in getProjectBySlug, checking canonical dataset:', error);
    }
  }

  return INITIAL_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export async function saveContactMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<{ id: string; storageMode: 'postgres' | 'preview-memory' }> {
  const id = `msg_${crypto.randomUUID()}`;
  const db = getPool();

  if (db) {
    try {
      await ensurePostgresReady(db);
      await db.query(
        `INSERT INTO contact_messages (id, name, email, subject, message) VALUES ($1, $2, $3, $4, $5)`,
        [id, input.name, input.email, input.subject, input.message],
      );
      return { id, storageMode: 'postgres' };
    } catch (error) {
      console.error('PostgreSQL insert error in saveContactMessage:', error);
    }
  }

  memoryMessages.unshift({
    id,
    name: input.name,
    email: input.email,
    subject: input.subject,
    message: input.message,
    createdAt: new Date().toISOString(),
  });

  if (memoryMessages.length > 200) {
    memoryMessages.pop();
  }

  return { id, storageMode: 'preview-memory' };
}
