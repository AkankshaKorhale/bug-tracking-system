const mongoose = require('mongoose');
const Counter = require('./Counter');
const { STATUSES, PRIORITIES, SEVERITIES, CATEGORIES } = require('../config/constants');

const bugSchema = new mongoose.Schema(
  {
    bugId: { type: String, unique: true, index: true },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [5, 'Title must be at least 5 characters'],
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [5000, 'Description cannot exceed 5000 characters'],
    },
    stepsToReproduce: {
      type: String,
      required: [true, 'Steps to reproduce are required'],
      trim: true,
      minlength: [5, 'Steps to reproduce must be at least 5 characters'],
      maxlength: [5000, 'Steps to reproduce cannot exceed 5000 characters'],
    },
    expectedResult: {
      type: String,
      required: [true, 'Expected result is required'],
      trim: true,
      maxlength: [2000, 'Expected result cannot exceed 2000 characters'],
    },
    actualResult: {
      type: String,
      required: [true, 'Actual result is required'],
      trim: true,
      maxlength: [2000, 'Actual result cannot exceed 2000 characters'],
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: 'Priority must be one of: ' + PRIORITIES.join(', ') },
      required: [true, 'Priority is required'],
      default: 'Medium',
    },
    severity: {
      type: String,
      enum: { values: SEVERITIES, message: 'Severity must be one of: ' + SEVERITIES.join(', ') },
      required: [true, 'Severity is required'],
      default: 'Major',
    },
    category: {
      type: String,
      enum: { values: CATEGORIES, message: 'Category must be one of: ' + CATEGORIES.join(', ') },
      required: [true, 'Category is required'],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: 'Status must be one of: ' + STATUSES.join(', ') },
      default: 'Open',
    },
    reportedBy: {
      type: String,
      required: [true, 'Reporter name is required'],
      trim: true,
      maxlength: [80, 'Reporter name cannot exceed 80 characters'],
    },
    assignedTo: {
      type: String,
      trim: true,
      default: 'Unassigned',
      maxlength: [80, 'Assigned developer cannot exceed 80 characters'],
    },
    dateReported: { type: Date, default: Date.now },
  },
  { timestamps: true } // adds createdAt and updatedAt automatically
);

// Give every new bug a readable ID such as BUG-0001
bugSchema.pre('validate', async function () {
  if (this.isNew && !this.bugId) {
    const counter = await Counter.findByIdAndUpdate(
      'bug',
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.bugId = `BUG-${String(counter.seq).padStart(4, '0')}`;
  }
});

// Collection name becomes "bugs" automatically (model name "Bug" -> "bugs")
module.exports = mongoose.model('Bug', bugSchema);
