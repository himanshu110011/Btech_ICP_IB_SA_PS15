import mongoose from 'mongoose';

export const ENQUIRY_STATUSES = ['NEW', 'READ', 'REPLIED', 'ARCHIVED'];

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    company: { type: String, default: '', trim: true, maxlength: 200 },
    budget: { type: String, default: '', trim: true, maxlength: 100 },
    service: { type: String, default: '', trim: true, maxlength: 100 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
    status: { type: String, enum: ENQUIRY_STATUSES, default: 'NEW' },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ email: 1, createdAt: -1 });

export const Enquiry = mongoose.model('Enquiry', enquirySchema);
