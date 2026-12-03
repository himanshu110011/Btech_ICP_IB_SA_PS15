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
