import { runSeed, seedProjects } from '../src/scripts/seedProjects.js';
import Project from '../src/models/Project.js';

describe('seedProjects', () => {
  it('creates development records', async () => {
    const result = await runSeed({ log: () => {} });
    expect(result.created).toBe(seedProjects.length);
    expect(await Project.countDocuments()).toBe(seedProjects.length);
  });

  it('is idempotent', async () => {
    await runSeed({ log: () => {} });
    const second = await runSeed({ log: () => {} });
    expect(second.created).toBe(0);
    expect(second.skipped).toBe(seedProjects.length);
    expect(await Project.countDocuments()).toBe(seedProjects.length);
  });

  it('never fabricates real client outcomes', () => {
    for (const p of seedProjects) {
      expect(p.clientName || '').toBe('');
      expect(p.result.toLowerCase()).toContain('concept');
      expect(p.summary.toLowerCase()).toContain('sample');
    }
  });
});