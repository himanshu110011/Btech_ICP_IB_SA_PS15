import request from 'supertest';
import app from '../src/app.js'; // <-- apne app.js ka export path
import Project from '../src/models/Project.js';
import { validProject } from './helpers/factory.js';

const published = (slug, extra = {}) =>
  validProject({ slug, title: slug, isPublished: true, ...extra });

describe('GET /api/v1/projects', () => {
  beforeEach(async () => {
    await Project.create([
      published('cafe-a', { industry: 'CAFE', featured: true, order: 1 }),
      published('cafe-b', { industry: 'CAFE', featured: false, order: 2 }),
      published('real-a', { industry: 'REAL_ESTATE', order: 3 }),
      validProject({ slug: 'draft-a', title: 'Draft A', isPublished: false }),
    ]);
  });

  it('returns 200 and only published projects', async () => {
    const res = await request(app).get('/api/v1/projects');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    const slugs = res.body.data.projects.map((p) => p.slug);
    expect(slugs).toContain('cafe-a');
    expect(slugs).not.toContain('draft-a');
    expect(res.body.data.pagination.total).toBe(3);
  });

  it('never leaks internal fields', async () => {
    const res = await request(app).get('/api/v1/projects');
    const first = res.body.data.projects[0];
    expect(first).not.toHaveProperty('isPublished');
    expect(first).not.toHaveProperty('order');
  });

  it('filters by industry', async () => {
    const res = await request(app).get('/api/v1/projects?industry=CAFE');
    expect(res.status).toBe(200);
    expect(res.body.data.projects).toHaveLength(2);
    expect(res.body.data.projects.every((p) => p.industry === 'CAFE')).toBe(true);
  });

  it('filters featured projects', async () => {
    const res = await request(app).get('/api/v1/projects?featured=true');
    expect(res.body.data.projects).toHaveLength(1);
    expect(res.body.data.projects[0].slug).toBe('cafe-a');
  });

  it('paginates results', async () => {
    const res = await request(app).get('/api/v1/projects?page=2&limit=2');
    expect(res.body.data.projects).toHaveLength(1);
    expect(res.body.data.pagination).toMatchObject({ page: 2, limit: 2, total: 3, totalPages: 2 });
  });

  it('rejects an invalid industry', async () => {
    const res = await request(app).get('/api/v1/projects?industry=BANKING');
    expect(res.status).toBe(400);
  });

  it('rejects invalid page/limit', async () => {
    expect((await request(app).get('/api/v1/projects?page=0')).status).toBe(400);
    expect((await request(app).get('/api/v1/projects?limit=9999')).status).toBe(400);
  });

  it('returns a valid empty response', async () => {
    await Project.deleteMany({});
    const res = await request(app).get('/api/v1/projects');
    expect(res.status).toBe(200);
    expect(res.body.data.projects).toEqual([]);
    expect(res.body.data.pagination.totalPages).toBe(0);
  });
});

describe('GET /api/v1/projects/:slug', () => {
  beforeEach(async () => {
    await Project.create([
      published('ember-cafe-digital-experience'),
      validProject({ slug: 'hidden-draft', title: 'Hidden Draft', isPublished: false }),
    ]);
  });

  it('returns a published project', async () => {
    const res = await request(app).get('/api/v1/projects/ember-cafe-digital-experience');
    expect(res.status).toBe(200);
    expect(res.body.data.project).toMatchObject({
      slug: 'ember-cafe-digital-experience',
      industry: 'CAFE',
    });
    expect(res.body.data.project).toHaveProperty('problem');
    expect(res.body.data.project).not.toHaveProperty('isPublished');
    expect(res.body.data.project).not.toHaveProperty('order');
  });

  it('returns 404 for a missing slug', async () => {
    expect((await request(app).get('/api/v1/projects/does-not-exist')).status).toBe(404);
  });

  it('returns 404 for an unpublished slug', async () => {
    expect((await request(app).get('/api/v1/projects/hidden-draft')).status).toBe(404);
  });

  it('safely handles an invalid slug', async () => {
    const res = await request(app).get('/api/v1/projects/Bad Slugs!!');
    expect(res.status).toBe(404);
  });
});