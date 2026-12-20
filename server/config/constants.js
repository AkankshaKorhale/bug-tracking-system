// Single source of truth for allowed values (used by the model and the validator)
module.exports = {
  STATUSES: ['Open', 'In Progress', 'Resolved', 'Closed', 'Reopened'],
  PRIORITIES: ['Low', 'Medium', 'High', 'Critical'],
  SEVERITIES: ['Minor', 'Major', 'Critical'],
  CATEGORIES: ['UI', 'Backend', 'Database', 'Performance', 'Security', 'Other'],
};
