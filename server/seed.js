// Fills the database with sample bugs so the dashboard has something to show.
// Run with:  npm run seed   (this DELETES existing bugs first)
require('dotenv').config();
const mongoose = require('mongoose');
const Bug = require('./models/Bug');
const Counter = require('./models/Counter');

const daysAgo = (n) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

const samples = [
  ['Login button unresponsive on Safari', 'UI', 'High', 'Major', 'Open', 'Priya Sharma', 'Rahul Verma', 1],
  ['API returns 500 when email contains a plus sign', 'Backend', 'Critical', 'Critical', 'In Progress', 'Amit Joshi', 'Sneha Patil', 2],
  ['Dashboard charts load slowly with 10k records', 'Performance', 'Medium', 'Major', 'Open', 'Neha Kulkarni', 'Rahul Verma', 3],
  ['Password reset token never expires', 'Security', 'Critical', 'Critical', 'In Progress', 'Karan Mehta', 'Sneha Patil', 4],
  ['Duplicate records created on double click', 'Database', 'High', 'Major', 'Resolved', 'Priya Sharma', 'Aarav Singh', 6],
  ['Footer overlaps content on small screens', 'UI', 'Low', 'Minor', 'Closed', 'Neha Kulkarni', 'Aarav Singh', 8],
  ['Date picker shows wrong month in February', 'UI', 'Medium', 'Minor', 'Reopened', 'Amit Joshi', 'Rahul Verma', 9],
  ['Search is case-sensitive for usernames', 'Backend', 'Medium', 'Major', 'Resolved', 'Karan Mehta', 'Sneha Patil', 11],
  ['Missing index slows order lookup query', 'Database', 'High', 'Major', 'Open', 'Aarav Singh', 'Unassigned', 12],
  ['Typo in the account settings header', 'Other', 'Low', 'Minor', 'Closed', 'Priya Sharma', 'Aarav Singh', 14],
  ['Session not cleared after logout', 'Security', 'High', 'Critical', 'Open', 'Neha Kulkarni', 'Sneha Patil', 15],
  ['Export to CSV drops non-English characters', 'Backend', 'Medium', 'Major', 'In Progress', 'Amit Joshi', 'Rahul Verma', 18],
];

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/bug_tracking_db');
  await Bug.deleteMany({});
  await Counter.deleteMany({});

  // Oldest first so the generated IDs (BUG-0001...) follow the timeline
  for (const [title, category, priority, severity, status, reportedBy, assignedTo, age] of [...samples].reverse()) {
    const date = daysAgo(age);
    await Bug.create({
      title,
      description: `${title}. This was noticed during regular testing and affects normal use of the application.`,
      stepsToReproduce: '1. Open the application\n2. Go to the affected screen\n3. Perform the action described in the title',
      expectedResult: 'The feature works correctly without errors.',
      actualResult: 'The feature misbehaves as described in the bug title.',
      category,
      priority,
      severity,
      status,
      reportedBy,
      assignedTo,
      dateReported: date,
      createdAt: date,
      updatedAt: date,
    });
  }

  console.log(`Seeded ${samples.length} sample bugs into ${mongoose.connection.name}`);
  await mongoose.disconnect();
};

run().catch((err) => {
  console.error('Seeding failed:', err.message);
  process.exit(1);
});
