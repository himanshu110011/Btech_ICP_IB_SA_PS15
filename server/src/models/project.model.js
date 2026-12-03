import mongoose from 'mongoose';

export const PROJECT_INDUSTRIES = [
  'REAL_ESTATE',
  'CAFE',
  'CLOTHING',
  'HEALTHCARE',
  'CRM',
  'ECOMMERCE',
  'OTHER',
];

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true },
    industry: { type: String, required: true, enum: PROJECT_INDUSTRIES, index: true },
    summary: { type: String, required: true, trim: true },
    problem: { type: String, required: true, trim: true },
    solution: { type: String, required: true, trim: true },
    result: { type: String, required: true, trim: true },
    coverImage: { type: String, required: true, trim: true },
    gallery: { type: [String], default: [] },
    techStack: { type: [String], default: [] },
    liveUrl: { type: String, default: '', trim: true },
    clientName: { type: String, default: '', trim: true },
    year: { type: Number, min: 2000, max: 2100 },
    featured: { type: Boolean, default: false, index: true },
    isPublished: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

projectSchema.index({ isPublished: 1, featured: 1, createdAt: -1 });

export const Project = mongoose.model('Project', projectSchema);
