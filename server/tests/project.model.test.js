import Project from '../src/models/Project.js';
import { validProject } from './helpers/factory.js';

describe('Project model', () => {
  it('creates a valid project', async () => {
    const doc = await Project.create(validProject());
    expect(doc._id).toBeDefined();
    expect(doc.isPublished).toBe(false);
  });

  it('rejects a missing title', async () => {
    await expect(Project.create(validProject({ title: undefined }))).rejects.toThrow(/title/i);
  });

  it('rejects an invalid industry', async () => {
    await expect(Project.create(validProject({ industry: 'BANKING' }))).rejects.toThrow();
  });

  it('rejects a duplicate slug', async () => {
  await Project.create(validProject({ slug: 'dup-slug' }));
  try {
    await Project.create(validProject({ title: 'Other', slug: 'dup-slug' }));
    throw new Error('Expected duplicate key error');
  } catch (err) {
    const isDup = err.code === 11000 || err.code === 'DUPLICATE_SLUG' || err.statusCode === 409;
    expect(isDup).toBe(true);
  }
  });

  it('generates timestamps', async () => {
    const doc = await Project.create(validProject({ slug: 'ts-project' }));
    expect(doc.createdAt).toBeInstanceOf(Date);
    expect(doc.updatedAt).toBeInstanceOf(Date);
  });

  it('defaults isPublished to false', async () => {
    const doc = await Project.create(validProject({ slug: 'draft-project', isPublished: undefined }));
    expect(doc.isPublished).toBe(false);
  });

  it('requires a cover image when published', async () => {
    await expect(
      Project.create(validProject({ slug: 'pub-no-cover', isPublished: true, coverImage: undefined }))
    ).rejects.toThrow(/cover image/i);
  });
});