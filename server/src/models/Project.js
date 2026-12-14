// models/Project.js
import mongoose from 'mongoose';

export const PROJECT_STATUSES = ['active', 'archived'];

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 3, maxlength: 80 },
    description: { type: String, trim: true, default: '' },
    status: { type: String, enum: PROJECT_STATUSES, default: 'active' },
    deadline: { type: Date },
    // owner et members (ref: 'User') seront ajoutés au chapitre 5 avec l'authentification
  },
  { timestamps: true, versionKey: false }, // createdAt, updatedAt automatiques
);

projectSchema.index({ status: 1 });

export const Project = mongoose.model('Project', projectSchema);