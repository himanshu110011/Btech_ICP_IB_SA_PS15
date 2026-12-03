import mongoose from 'mongoose';

/** Approved industry enum — do not add alternate spellings. */
export const INDUSTRIES = Object.freeze([
  'REAL_ESTATE',
  'CAFE',
  'CLOTHING',
  'HEALTHCARE',
  'CRM',
  'ECOMMERCE',
  'OTHER',
]);

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const isHttpUrl = (value) => /^https?:\/\/\S+$/i.test(String(value || '').trim());

export function slugify(input) {
  return String(input || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const mediaSchema = new mongoose.Schema(
  {
    url: {
      type: String,
      required: [true, 'Media URL is required'],
      trim: true,
      validate: {
        validator: isHttpUrl,
        message: 'Media URL must be a valid HTTP/HTTPS URL',
      },
    },
    publicId: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [140, 'Title cannot exceed 140 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      trim: true,
      lowercase: true,
      unique: true,
      match: [SLUG_REGEX, 'Slug must be URL-safe (lowercase letters, numbers, hyphens)'],
    },
    industry: {
      type: String,
      required: [true, 'Industry is required'],
      enum: {
        values: INDUSTRIES,
        message: `Industry must be one of: ${INDUSTRIES.join(', ')}`,
      },
    },
    summary: {
      type: String,
      required: [true, 'Summary is required'],
      trim: true,
      maxlength: [300, 'Summary cannot exceed 300 characters'],
    },
    problem: {
      type: String,
      required: [true, 'Problem is required'],
      trim: true,
    },
    solution: {
      type: String,
      required: [true, 'Solution is required'],
      trim: true,
    },
    result: {
      type: String,
      required: [true, 'Result is required'],
      trim: true,
    },
    coverImage: { type: mediaSchema, default: undefined },
    gallery: { type: [mediaSchema], default: [] },
    techStack: {
      type: [{ type: String, trim: true }],
      default: [],
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
      validate: {
        validator: (v) => !v || isHttpUrl(v),
        message: 'Live URL must be a valid HTTP/HTTPS URL',
      },
    },
    clientName: { type: String, trim: true, default: '' },
    year: {
      type: mongoose.Schema.Types.Mixed,
      validate: {
        validator: (v) => v === undefined || v === null || v === '' || /^\d{4}$/.test(String(v)),
        message: 'Year must be a four-digit year',
      },
    },
    featured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: false },
    order: { type: Number, default: 0, min: 0 },
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform: (_doc, ret) => {
        delete ret.__v;
        return ret;
      },
    },
  }
);

/* ---------- indexes ---------- */
projectSchema.index({ isPublished: 1, featured: 1, order: 1, createdAt: -1 });
projectSchema.index({ isPublished: 1, industry: 1, order: 1, createdAt: -1 });

/* ---------- hooks ---------- */
projectSchema.pre('validate', function autoSlugAndPublishRules() {
  // Mongoose 9 async hooks: no 'next()' needed
  if (!this.slug && this.title) {
    this.slug = slugify(this.title);
  }
  if (this.isPublished) {
    const coverUrl = this.coverImage && this.coverImage.url;
    if (!isHttpUrl(coverUrl)) {
      this.invalidate(
        'coverImage.url',
        'A published project must have a valid cover image URL'
      );
    }
  }
});

/** Map Mongo duplicate-key error to a clean 409 error. */
projectSchema.post('save', function handleDuplicateKey(error, _doc, next) {
  if (error && error.code === 11000) {
    const err = new Error('A project with this slug already exists');
    err.statusCode = 409;
    err.code = 'DUPLICATE_SLUG';
    return next(err);
  }
  next(error);
});

const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);

export default Project;