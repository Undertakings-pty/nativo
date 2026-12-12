// Regenerates ../database/02-seed.sql and the demo catalogue used by the
// GitHub Pages build (../frontend/public/demo/*.json) from src/database/seed-data.ts.
// Run with: npm run db:seed-sql
import { mkdirSync, writeFileSync } from 'node:fs';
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

// Same shape as GET /api/categories and GET /api/products (ids follow insert order).
const demoDir = join(import.meta.dirname, '../../frontend/public/demo');
mkdirSync(demoDir, { recursive: true });
const categories = seedCategories.map((c, i) => ({ id: i + 1, ...c }));
const products = seedProducts
  .map(({ category, ...p }, i) => {
    const cat = categories.find((c) => c.slug === category)!;
    return { id: i + 1, ...p, active: true, categoryId: cat.id, category: cat };
  })
  .sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
writeFileSync(join(demoDir, 'categories.json'), JSON.stringify(categories, null, 2) + '\n');
writeFileSync(join(demoDir, 'products.json'), JSON.stringify(products, null, 2) + '\n');
console.log('frontend/public/demo/*.json written');
