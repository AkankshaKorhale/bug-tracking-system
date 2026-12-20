const mongoose = require('mongoose');
const Bug = require('../models/Bug');
const { STATUSES, PRIORITIES, SEVERITIES, CATEGORIES } = require('../config/constants');
const { createError, asyncHandler } = require('../middleware/errorHandler');

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Finds a bug by Mongo _id or by its readable ID (e.g. BUG-0003)
const findBugOrFail = async (idParam) => {
  let bug = null;
  if (mongoose.isValidObjectId(idParam)) bug = await Bug.findById(idParam);
  if (!bug) bug = await Bug.findOne({ bugId: String(idParam).toUpperCase() });
  if (!bug) throw createError(404, 'Bug not found');
  return bug;
};

// GET /api/bugs?search=&status=&priority=&severity=&category=&sort=newest|oldest&page=1&limit=10
const getBugs = asyncHandler(async (req, res) => {
  const { search, status, priority, severity, category, sort = 'newest' } = req.query;
  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);

  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (severity) filter.severity = severity;
  if (category) filter.category = category;

  if (search && search.trim()) {
    const pattern = escapeRegex(search.trim());
    filter.$or = [
      { title: { $regex: pattern, $options: 'i' } },
      { bugId: { $regex: pattern, $options: 'i' } },
    ];
  }

  const sortOrder = sort === 'oldest' ? 1 : -1;

  const [total, bugs] = await Promise.all([
    Bug.countDocuments(filter),
    Bug.find(filter)
      .sort({ createdAt: sortOrder, _id: sortOrder })
      .skip((page - 1) * limit)
      .limit(limit),
  ]);

  res.json({
    success: true,
    data: bugs,
    pagination: { total, page, limit, pages: Math.max(Math.ceil(total / limit), 1) },
  });
});

// GET /api/bugs/stats
const getStats = asyncHandler(async (req, res) => {
  const countBy = async (field, allowed) => {
    const rows = await Bug.aggregate([{ $group: { _id: `$${field}`, count: { $sum: 1 } } }]);
    const result = Object.fromEntries(allowed.map((value) => [value, 0]));
    rows.forEach((row) => {
      if (row._id in result) result[row._id] = row.count;
    });
    return result;
  };

  const [total, byStatus, byPriority, bySeverity, byCategory, recent] = await Promise.all([
    Bug.countDocuments(),
    countBy('status', STATUSES),
    countBy('priority', PRIORITIES),
    countBy('severity', SEVERITIES),
    countBy('category', CATEGORIES),
    Bug.find().sort({ createdAt: -1, _id: -1 }).limit(5),
  ]);

  res.json({
    success: true,
    data: {
      total,
      open: byStatus['Open'],
      inProgress: byStatus['In Progress'],
      resolved: byStatus['Resolved'],
      closed: byStatus['Closed'],
      reopened: byStatus['Reopened'],
      critical: byPriority['Critical'],
      byStatus,
      byPriority,
      bySeverity,
      byCategory,
      recent,
    },
  });
});

// GET /api/bugs/:id
const getBugById = asyncHandler(async (req, res) => {
  const bug = await findBugOrFail(req.params.id);
  res.json({ success: true, data: bug });
});

// POST /api/bugs
const createBug = asyncHandler(async (req, res) => {
  const bug = await Bug.create(req.body);
  res.status(201).json({ success: true, message: 'Bug reported successfully', data: bug });
});

// PUT or PATCH /api/bugs/:id
const updateBug = asyncHandler(async (req, res) => {
  const bug = await findBugOrFail(req.params.id);
  bug.set(req.body);
  await bug.save(); // runs the Mongoose validators again
  res.json({ success: true, message: 'Bug updated successfully', data: bug });
});

// DELETE /api/bugs/:id
const deleteBug = asyncHandler(async (req, res) => {
  const bug = await findBugOrFail(req.params.id);
  await bug.deleteOne();
  res.json({ success: true, message: 'Bug deleted successfully', data: { _id: bug._id, bugId: bug.bugId } });
});

module.exports = { getBugs, getStats, getBugById, createBug, updateBug, deleteBug };
