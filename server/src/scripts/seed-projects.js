import mongoose from 'mongoose';
import { connectDatabase } from '../config/database.js';
import { Project } from '../models/project.model.js';

const concepts = [
  {
    title: 'Concept: Ember House',
    slug: 'concept-ember-house',
    industry: 'CAFE',
    summary: 'A concept digital storefront for a neighborhood cafe.',
    problem: 'Concept brief: make a cafe menu and its atmosphere easy to discover online.',
    solution: 'An editorial landing page concept with a readable menu, location details, and clear visit information.',
    result: 'Demonstration concept only. No real client engagement or business results are claimed.',
    coverImage:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1400&q=85',
    ],
    techStack: ['React', 'Figma'],
    clientName: 'Angaar Labs concept',
    year: 2026,
    featured: true,
    isPublished: true,
  },
  {
    title: 'Concept: Stillform',
    slug: 'concept-stillform',
    industry: 'CLOTHING',
    summary: 'A concept storefront exploring a calm, product-first clothing experience.',
    problem: 'Concept brief: help customers browse a considered apparel collection without visual clutter.',
    solution: 'A responsive shop concept focused on product photography, clear sizing, and straightforward discovery.',
    result: 'Demonstration concept only. No real client engagement or business results are claimed.',
    coverImage:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85',
    ],
    techStack: ['React', 'Figma'],
    clientName: 'Angaar Labs concept',
    year: 2026,
    featured: true,
    isPublished: true,
  },
  {
    title: 'Concept: Cedar & Form',
    slug: 'concept-cedar-and-form',
    industry: 'REAL_ESTATE',
    summary: 'A concept property discovery site centered on place and practical details.',
    problem: 'Concept brief: give prospective residents a clear way to understand a property and its setting.',
    solution: 'A visual property overview concept with structured features, gallery imagery, and enquiry prompts.',
    result: 'Demonstration concept only. No real client engagement or business results are claimed.',
    coverImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    ],
    techStack: ['React', 'Figma'],
    clientName: 'Angaar Labs concept',
    year: 2026,
    featured: true,
    isPublished: true,
  },
  {
    title: 'Concept: Careline Clinic',
    slug: 'concept-careline-clinic',
    industry: 'HEALTHCARE',
    summary: 'A concept patient portal centered on clear appointment booking and clinic discovery.',
    problem: 'Concept brief: help patients find specialists, timings, and book visits without phone wait times.',
    solution: 'A calm, accessible appointment flow with doctor profiles, slot selection, and clear clinic guidance.',
    result: 'Demonstration concept only. No real client engagement or business results are claimed.',
    coverImage:
      'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1666886573419-aaaca27447de?auto=format&fit=crop&w=1400&q=85',
    ],
    techStack: ['React', 'Express', 'MongoDB'],
    clientName: 'Angaar Labs concept',
    year: 2026,
    featured: false,
    isPublished: true,
  },
  {
    title: 'Concept: Forge CRM',
    slug: 'concept-forge-crm',
    industry: 'CRM',
    summary: 'A concept sales pipeline and client workspace designed for growing service teams.',
    problem: 'Concept brief: replace scattered spreadsheets with one clear view of leads, tasks, and follow-ups.',
    solution: 'A focused CRM dashboard concept featuring stage pipelines, enquiry timelines, and quick status updates.',
    result: 'Demonstration concept only. No real client engagement or business results are claimed.',
    coverImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=85',
    ],
    techStack: ['React', 'Node.js', 'MongoDB'],
    clientName: 'Angaar Labs concept',
    year: 2026,
    featured: false,
    isPublished: true,
  },
  {
    title: 'Concept: Bazaar Commerce',
    slug: 'concept-bazaar-commerce',
    industry: 'ECOMMERCE',
    summary: 'A concept digital storefront built for fast product discovery and straightforward checkout.',
    problem: 'Concept brief: simplify catalog browsing, filtering, and cart review across mobile devices.',
    solution: 'A responsive e-commerce concept with category filtering, variant selectors, and a streamlined checkout.',
    result: 'Demonstration concept only. No real client engagement or business results are claimed.',
    coverImage:
      'https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85',
    ],
    techStack: ['React', 'Tailwind CSS', 'Node.js'],
    clientName: 'Angaar Labs concept',
    year: 2026,
    featured: false,
    isPublished: true,
  },
  {
    title: 'Concept: Northstar Journal',
    slug: 'concept-northstar-journal',
    industry: 'OTHER',
    summary: 'A concept editorial publishing platform for independent design essays and research notes.',
    problem: 'Concept brief: give long-form writing and visual essays a focused, distraction-free reading layout.',
    solution: 'A typography-first web concept with curated reading lists, issue archives, and responsive layouts.',
    result: 'Demonstration concept only. No real client engagement or business results are claimed.',
    coverImage:
      'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1534375971785-5c1826f739d8?auto=format&fit=crop&w=1400&q=85',
    ],
    techStack: ['React', 'Figma', 'Tailwind CSS'],
    clientName: 'Angaar Labs concept',
    year: 2026,
    featured: false,
    isPublished: true,
  },
];

async function seedProjects() {
  await connectDatabase();

  let inserted = 0;
  for (const project of concepts) {
    const result = await Project.updateOne(
      { slug: project.slug },
      { $setOnInsert: project },
      { upsert: true, runValidators: true }
    );
    if (result.upsertedCount) inserted += 1;
  }

  console.log(`Project seed complete: ${inserted} inserted, ${concepts.length - inserted} already present.`);
}

seedProjects()
  .catch((error) => {
    console.error('Unable to seed projects:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
