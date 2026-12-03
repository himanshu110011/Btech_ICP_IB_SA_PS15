import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import Project from '../models/Project.js';

const IMG = (label) =>
  `https://placehold.co/1200x800/1A1614/F2660A/png?text=${encodeURIComponent(label)}`;

const SAMPLE_LABEL = 'Sample project (demo data) — ';

export const seedProjects = [
  {
    title: 'Ember Cafe Digital Experience',
    slug: 'ember-cafe-digital-experience',
    industry: 'CAFE',
    summary: `${SAMPLE_LABEL}a warm, motion-led site concept for a specialty coffee brand.`,
    problem: 'Concept brief: cafe visitors could not find the menu, timings or location quickly on mobile.',
    solution: 'Concept design of a single-page experience with sticky menu, gallery and map-first contact block.',
    result: 'Concept project — no business outcome measured.',
    coverImage: { url: IMG('Ember Cafe'), publicId: 'seed/ember-cafe-cover' },
    gallery: [
      { url: IMG('Ember Cafe Home'), publicId: 'seed/ember-cafe-1' },
      { url: IMG('Ember Cafe Menu'), publicId: 'seed/ember-cafe-2' },
    ],
    techStack: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    year: '2024',
    featured: true,
    isPublished: true,
    order: 1,
  },
  {
    title: 'Aranya Estates Website Concept',
    slug: 'aranya-estates-website-concept',
    industry: 'REAL_ESTATE',
    summary: `${SAMPLE_LABEL}a property listing concept with map-led discovery.`,
    problem: 'Concept brief: buyers struggled to compare plots without calling an agent.',
    solution: 'Concept of filterable listing cards, plot detail view and enquiry CTA.',
    result: 'Concept project — no business outcome measured.',
    coverImage: { url: IMG('Aranya Estates'), publicId: 'seed/aranya-cover' },
    gallery: [{ url: IMG('Aranya Listings'), publicId: 'seed/aranya-1' }],
    techStack: ['Next.js', 'MongoDB', 'Mapbox'],
    year: '2024',
    featured: true,
    isPublished: true,
    order: 2,
  },
  {
    title: 'Loom & Ash Storefront Concept',
    slug: 'loom-ash-storefront-concept',
    industry: 'CLOTHING',
    summary: `${SAMPLE_LABEL}a minimal apparel storefront concept with editorial product pages.`,
    problem: 'Concept brief: product photography was buried under generic grid layouts.',
    solution: 'Concept of an editorial product page with lookbook gallery and size guide.',
    result: 'Concept project — no business outcome measured.',
    coverImage: { url: IMG('Loom and Ash'), publicId: 'seed/loom-ash-cover' },
    gallery: [{ url: IMG('Loom Product Page'), publicId: 'seed/loom-ash-1' }],
    techStack: ['React', 'Node.js', 'Cloudinary'],
    year: '2024',
    featured: true,
    isPublished: true,
    order: 3,
  },
  {
    title: 'Careline Clinic Portal Concept',
    slug: 'careline-clinic-portal-concept',
    industry: 'HEALTHCARE',
    summary: `${SAMPLE_LABEL}an appointment-first clinic portal concept.`,
    problem: 'Concept brief: appointment requests were handled only over phone calls.',
    solution: 'Concept of a multi-step booking form with accessible validation and confirmation states.',
    result: 'Concept project — no business outcome measured.',
    coverImage: { url: IMG('Careline Clinic'), publicId: 'seed/careline-cover' },
    gallery: [{ url: IMG('Careline Booking'), publicId: 'seed/careline-1' }],
    techStack: ['Next.js', 'Zod', 'MongoDB'],
    year: '2025',
    featured: false,
    isPublished: true,
    order: 4,
  },
  {
    title: 'Forge CRM Dashboard Concept',
    slug: 'forge-crm-dashboard-concept',
    industry: 'CRM',
    summary: `${SAMPLE_LABEL}a sales pipeline dashboard concept for small teams.`,
    problem: 'Concept brief: pipeline stages were tracked manually in spreadsheets.',
    solution: 'Concept of a kanban pipeline, lead detail drawer and status workflow.',
    result: 'Concept project — no business outcome measured.',
    coverImage: { url: IMG('Forge CRM'), publicId: 'seed/forge-crm-cover' },
    gallery: [{ url: IMG('Forge Pipeline'), publicId: 'seed/forge-crm-1' }],
    techStack: ['React', 'Express', 'MongoDB'],
    year: '2025',
    featured: false,
    isPublished: true,
    order: 5,
  },
  {
    title: 'Bazaar Marketplace Concept',
    slug: 'bazaar-marketplace-concept',
    industry: 'ECOMMERCE',
    summary: `${SAMPLE_LABEL}a multi-vendor marketplace concept with cart and checkout flow.`,
    problem: 'Concept brief: no unified checkout flow existed between vendors.',
    solution: 'Concept of a shared cart, vendor grouping and address-step checkout.',
    result: 'Concept project — no business outcome measured.',
    coverImage: { url: IMG('Bazaar Marketplace'), publicId: 'seed/bazaar-cover' },
    gallery: [{ url: IMG('Bazaar Checkout'), publicId: 'seed/bazaar-1' }],
    techStack: ['Next.js', 'Stripe (concept)', 'MongoDB'],
    year: '2025',
    featured: false,
    isPublished: true,
    order: 6,
  },
  {
    title: 'Studio Portfolio Concept',
    slug: 'studio-portfolio-concept',
    industry: 'OTHER',
    summary: `${SAMPLE_LABEL}a dark, motion-led studio portfolio concept.`,
    problem: 'Concept brief: portfolio sites felt generic and lacked a distinct visual identity.',
    solution: 'Concept of a scroll-reveal case-study layout with reduced-motion fallbacks.',
    result: 'Concept project — no business outcome measured.',
    coverImage: { url: IMG('Studio Portfolio'), publicId: 'seed/studio-portfolio-cover' },
    gallery: [{ url: IMG('Studio Case Study'), publicId: 'seed/studio-portfolio-1' }],
    techStack: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
    year: '2025',
    featured: false,
    isPublished: true,
    order: 7,
  },
];

/**
 * Idempotent: never deletes, never overwrites existing records.
 * Safe to run repeatedly.
 */
export async function runSeed({ log = console.log } = {}) {
  let created = 0;
  let skipped = 0;

  for (const doc of seedProjects) {
    const exists = await Project.exists({ slug: doc.slug });

    if (exists) {
      skipped += 1;
      continue;
    }

    try {
      await Project.create(doc);
      created += 1;
    } catch (err) {
      // Race-safe: unique index may fire if two seeds run at once.
      if (err.code === 11000 || err.code === 'DUPLICATE_SLUG') {
        skipped += 1;
        continue;
      }
      throw err;
    }
  }

  log(`[seed:projects] created=${created} skipped=${skipped} total=${seedProjects.length}`);
  return { created, skipped, total: seedProjects.length };
}

/* ---------- CLI entry ---------- */
const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const isProd = process.env.NODE_ENV === 'production';
  const force = process.argv.includes('--force');

  if (isProd && !force) {
    console.error('[seed:projects] Refusing to seed in production. Re-run with --force.');
    process.exit(1);
  }

  try {
    await connectDatabase(); 
    await runSeed();
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('[seed:projects] Failed:', err.message);
    await mongoose.disconnect().catch(() => {});
    process.exit(1);
  }
}