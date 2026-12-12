// Regenerates ../database/02-seed.sql from src/database/seed-data.ts.
// Run with: npm run db:seed-sql
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { seedCategories, seedProducts } from '../src/database/seed-data.ts';

const q = (v: string | number | boolean | null) =>
  v === null ? 'NULL' : typeof v === 'string' ? `N'${v.replaceAll("'", "''")}'` : typeof v === 'boolean' ? (v ? '1' : '0') : String(v);

const lines = [
  '/* Nativo — catálogo inicial. Generado por backend/scripts/generate-seed-sql.ts */',
  'USE Nativo;',
  'GO',
  'IF NOT EXISTS (SELECT 1 FROM dbo.categories)',
  'BEGIN',
  ...seedCategories.map(
    (c) =>
      `    INSERT INTO dbo.categories (slug, name, description, sortOrder) VALUES (${q(c.slug)}, ${q(c.name)}, ${q(c.description)}, ${q(c.sortOrder)});`,
  ),
  ...seedProducts.map(
    (p) =>
      `    INSERT INTO dbo.products (slug, sku, name, tagline, description, price, compareAtPrice, sizeLabel, visual, highlights, ingredients, howToUse, stock, featured, categoryId)\n` +
      `    SELECT ${[p.slug, p.sku, p.name, p.tagline, p.description, p.price, p.compareAtPrice, p.sizeLabel, p.visual, JSON.stringify(p.highlights), p.ingredients, p.howToUse, p.stock, p.featured].map(q).join(', ')}, id FROM dbo.categories WHERE slug = ${q(p.category)};`,
  ),
  'END',
  'GO',
  '',
];
writeFileSync(join(import.meta.dirname, '../../database/02-seed.sql'), lines.join('\n'));
console.log('database/02-seed.sql written');
