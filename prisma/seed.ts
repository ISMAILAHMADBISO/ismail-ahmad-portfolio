import { Pool } from 'pg';
import { INITIAL_PROJECTS } from '../server/projectsData.ts';

async function seed() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL environment variable is required to run database seed.');
  }

  const pool = new Pool({
    connectionString,
    ssl: connectionString.includes('localhost') ? false : { rejectUnauthorized: false },
  });

  try {
    for (const project of INITIAL_PROJECTS) {
      await pool.query(
        `
        INSERT INTO projects (
          id, title, slug, description, overview, category, filter_group,
          role, highlights, technologies, image, visual_variant,
          live_url, github_url, featured, created_at, updated_at
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17)
        ON CONFLICT (slug) DO UPDATE SET
          title = EXCLUDED.title,
          description = EXCLUDED.description,
          overview = EXCLUDED.overview,
          category = EXCLUDED.category,
          filter_group = EXCLUDED.filter_group,
          role = EXCLUDED.role,
          highlights = EXCLUDED.highlights,
          technologies = EXCLUDED.technologies,
          image = EXCLUDED.image,
          visual_variant = EXCLUDED.visual_variant,
          live_url = EXCLUDED.live_url,
          github_url = EXCLUDED.github_url,
          featured = EXCLUDED.featured,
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
    console.log(`Seeded ${INITIAL_PROJECTS.length} portfolio projects.`);
  } finally {
    await pool.end();
  }
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
