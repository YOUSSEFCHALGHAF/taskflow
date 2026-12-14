// models/Task.js
import mongoose from 'mongoose';

const { ObjectId } = mongoose.Schema.Types;
export const TASK_STATUSES = ['todo', 'doing', 'done'];
export const PRIORITIES = ['low', 'medium', 'high'];

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3, maxlength: 120 },
    description: { type: String, trim: true, default: '' },
    project: { type: ObjectId, ref: 'Project', required: true },
    assignee: { type: ObjectId, ref: 'User', default: null },
    status: { type: String, enum: TASK_STATUSES, default: 'todo' },
    priority: { type: String, enum: PRIORITIES, default: 'medium' },
    dueDate: { type: Date },
  },
  { timestamps: true, versionKey: false },
);

taskSchema.index({ project: 1, status: 1 }); // filtre le plus fréquent

export const Task = mongoose.model('Task', taskSchema);