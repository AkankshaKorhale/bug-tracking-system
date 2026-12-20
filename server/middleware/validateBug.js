const { STATUSES, PRIORITIES, SEVERITIES, CATEGORIES } = require('../config/constants');

// Validation rules for every field the client may send
const rules = {
  title: { label: 'Title', min: 5, max: 150 },
  description: { label: 'Description', min: 10, max: 5000 },
  stepsToReproduce: { label: 'Steps to reproduce', min: 5, max: 5000 },
  expectedResult: { label: 'Expected result', min: 3, max: 2000 },
  actualResult: { label: 'Actual result', min: 3, max: 2000 },
  reportedBy: { label: 'Reported by', min: 2, max: 80 },
  assignedTo: { label: 'Assigned developer', max: 80, optional: true },
  priority: { label: 'Priority', oneOf: PRIORITIES },
  severity: { label: 'Severity', oneOf: SEVERITIES },
  category: { label: 'Category', oneOf: CATEGORIES },
  status: { label: 'Status', oneOf: STATUSES, optional: true },
  dateReported: { label: 'Date reported', date: true, optional: true },
};

/**
 * validateBug(false) -> used for POST: all required fields must be present
 * validateBug(true)  -> used for PUT/PATCH: only the fields that are sent are checked
 * Unknown fields are removed so clients cannot write to fields they should not touch.
 */
const validateBug = (partial = false) => (req, res, next) => {
  const body = req.body || {};
  const clean = {};
  const errors = {};

  for (const [field, rule] of Object.entries(rules)) {
    const value = body[field];
    const isEmpty = value === undefined || value === null || (typeof value === 'string' && value.trim() === '');

    if (isEmpty) {
      if (value === undefined && partial) continue; // not sent in a partial update
      if (rule.optional) {
        if (field === 'assignedTo') clean.assignedTo = 'Unassigned';
        continue;
      }
      errors[field] = `${rule.label} is required`;
      continue;
    }

    if (typeof value !== 'string') {
      errors[field] = `${rule.label} must be text`;
      continue;
    }

    const text = value.trim();

    if (rule.oneOf) {
      if (!rule.oneOf.includes(text)) errors[field] = `${rule.label} must be one of: ${rule.oneOf.join(', ')}`;
      else clean[field] = text;
      continue;
    }

    if (rule.date) {
      const time = Date.parse(text);
      if (Number.isNaN(time)) errors[field] = `${rule.label} is not a valid date`;
      else if (time > Date.now() + 24 * 60 * 60 * 1000) errors[field] = `${rule.label} cannot be in the future`;
      else clean[field] = new Date(time);
      continue;
    }

    if (rule.min && text.length < rule.min) errors[field] = `${rule.label} must be at least ${rule.min} characters`;
    else if (rule.max && text.length > rule.max) errors[field] = `${rule.label} cannot exceed ${rule.max} characters`;
    else clean[field] = text;
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  if (partial && Object.keys(clean).length === 0) {
    return res.status(400).json({ success: false, message: 'No valid fields were provided to update' });
  }

  req.body = clean;
  next();
};

module.exports = validateBug;
