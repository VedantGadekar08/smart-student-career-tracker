const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Import models
const User = require('./models/User');
const Skill = require('./models/Skill');
const Certificate = require('./models/Certificate');
const Project = require('./models/Project');
const StudyLog = require('./models/StudyLog');
const Application = require('./models/Application');

// Helper to generate a date N days ago
const daysAgo = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    // Clear all collections
    await Promise.all([
      User.deleteMany({}),
      Skill.deleteMany({}),
      Certificate.deleteMany({}),
      Project.deleteMany({}),
      StudyLog.deleteMany({}),
      Application.deleteMany({}),
    ]);
    console.log('All collections cleared.');

    // Create demo user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('demo123456', salt);

    const demoUser = await User.create({
      name: 'Demo Student',
      email: 'demo@student.com',
      password: hashedPassword,
    });
    console.log(`Demo user created: ${demoUser.email}`);

    const userId = demoUser._id;

    // Seed Skills (8 skills across different categories and levels)
    const skills = await Skill.insertMany([
      { userId, skillName: 'JavaScript', level: 'Advanced', category: 'Programming' },
      { userId, skillName: 'React.js', level: 'Intermediate', category: 'Web' },
      { userId, skillName: 'Node.js', level: 'Intermediate', category: 'Web' },
      { userId, skillName: 'Python', level: 'Advanced', category: 'Programming' },
      { userId, skillName: 'MongoDB', level: 'Intermediate', category: 'Database' },
      { userId, skillName: 'PostgreSQL', level: 'Beginner', category: 'Database' },
      { userId, skillName: 'AWS EC2', level: 'Beginner', category: 'Cloud' },
      { userId, skillName: 'Docker', level: 'Expert', category: 'Cloud' },
    ]);
    console.log(`${skills.length} skills seeded.`);

    // Seed Certificates (4 from different providers)
    const certificates = await Certificate.insertMany([
      {
        userId,
        title: 'Full-Stack Web Development',
        provider: 'Coursera',
        completionDate: daysAgo(60),
        certificateLink: 'https://coursera.org/verify/fullstack-demo',
      },
      {
        userId,
        title: 'The Complete Node.js Developer Course',
        provider: 'Udemy',
        completionDate: daysAgo(45),
        certificateLink: 'https://udemy.com/certificate/nodejs-demo',
      },
      {
        userId,
        title: 'Google IT Automation with Python',
        provider: 'Google',
        completionDate: daysAgo(30),
        certificateLink: 'https://coursera.org/verify/google-python-demo',
      },
      {
        userId,
        title: 'AWS Cloud Practitioner',
        provider: 'AWS',
        completionDate: daysAgo(15),
        certificateLink: 'https://aws.amazon.com/verify/cloud-practitioner-demo',
      },
    ]);
    console.log(`${certificates.length} certificates seeded.`);

    // Seed Projects (4 with different statuses and technologies)
    const projects = await Project.insertMany([
      {
        userId,
        projectName: 'E-Commerce Platform',
        description: 'A full-stack e-commerce application with payment integration and admin dashboard.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        githubLink: 'https://github.com/demo/ecommerce-platform',
        status: 'Completed',
      },
      {
        userId,
        projectName: 'Chat Application',
        description: 'Real-time chat app with socket.io, supporting private and group messaging.',
        technologies: ['React', 'Socket.io', 'Express', 'MongoDB'],
        githubLink: 'https://github.com/demo/chat-app',
        status: 'In Progress',
      },
      {
        userId,
        projectName: 'AI Image Classifier',
        description: 'Machine learning project that classifies images using a trained CNN model.',
        technologies: ['Python', 'TensorFlow', 'Flask', 'Docker'],
        githubLink: 'https://github.com/demo/ai-image-classifier',
        status: 'In Progress',
      },
      {
        userId,
        projectName: 'Portfolio Website',
        description: 'Personal portfolio website with blog, project showcase, and contact form.',
        technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
        githubLink: 'https://github.com/demo/portfolio',
        status: 'Planning',
      },
    ]);
    console.log(`${projects.length} projects seeded.`);

    // Seed Study Logs (15 entries spread over last 30 days)
    const studyLogData = [
      { userId, subject: 'Data Structures', hours: 2, date: daysAgo(1), notes: 'Covered linked lists and trees' },
      { userId, subject: 'React.js', hours: 3, date: daysAgo(2), notes: 'Built custom hooks and context API' },
      { userId, subject: 'System Design', hours: 1.5, date: daysAgo(3), notes: 'Load balancing and caching strategies' },
      { userId, subject: 'Node.js', hours: 2, date: daysAgo(4), notes: 'REST API best practices and middleware' },
      { userId, subject: 'Algorithms', hours: 2.5, date: daysAgo(5), notes: 'Dynamic programming problems' },
      { userId, subject: 'MongoDB', hours: 1, date: daysAgo(7), notes: 'Aggregation pipeline and indexing' },
      { userId, subject: 'Python', hours: 2, date: daysAgo(9), notes: 'Decorators and generators' },
      { userId, subject: 'Data Structures', hours: 1.5, date: daysAgo(11), notes: 'Graph traversal BFS and DFS' },
      { userId, subject: 'AWS', hours: 2, date: daysAgo(13), notes: 'S3, Lambda, and API Gateway' },
      { userId, subject: 'React.js', hours: 3, date: daysAgo(15), notes: 'Redux toolkit and state management' },
      { userId, subject: 'Docker', hours: 1.5, date: daysAgo(18), notes: 'Docker Compose and networking' },
      { userId, subject: 'System Design', hours: 2, date: daysAgo(20), notes: 'Database sharding and replication' },
      { userId, subject: 'Algorithms', hours: 2, date: daysAgo(23), notes: 'Sorting algorithms comparison' },
      { userId, subject: 'JavaScript', hours: 1, date: daysAgo(26), notes: 'Closures, promises, and async/await' },
      { userId, subject: 'TypeScript', hours: 1.5, date: daysAgo(29), notes: 'Generics and utility types' },
    ];

    const studyLogs = await StudyLog.insertMany(studyLogData);
    console.log(`${studyLogs.length} study logs seeded.`);

    // Seed Applications (6 with different statuses)
    const applications = await Application.insertMany([
      {
        userId,
        companyName: 'Google',
        role: 'Software Engineer Intern',
        appliedDate: daysAgo(20),
        status: 'Interview',
        notes: 'Passed initial phone screen, technical interview scheduled',
      },
      {
        userId,
        companyName: 'Microsoft',
        role: 'Full Stack Developer',
        appliedDate: daysAgo(18),
        status: 'Applied',
        notes: 'Applied through careers portal',
      },
      {
        userId,
        companyName: 'Amazon',
        role: 'Backend Developer Intern',
        appliedDate: daysAgo(25),
        status: 'Offered',
        notes: 'Received offer letter, 6-month internship starting July',
      },
      {
        userId,
        companyName: 'Meta',
        role: 'Frontend Engineer',
        appliedDate: daysAgo(30),
        status: 'Rejected',
        notes: 'Rejected after final round, feedback: need more system design experience',
      },
      {
        userId,
        companyName: 'Netflix',
        role: 'Software Engineer',
        appliedDate: daysAgo(10),
        status: 'Applied',
        notes: 'Referral from alumni connection',
      },
      {
        userId,
        companyName: 'Stripe',
        role: 'Backend Engineer Intern',
        appliedDate: daysAgo(5),
        status: 'Interview',
        notes: 'Coding challenge completed, awaiting next round',
      },
    ]);
    console.log(`${applications.length} applications seeded.`);

    console.log('\n========================================');
    console.log('Database seeded successfully!');
    console.log('========================================');
    console.log('Demo Login Credentials:');
    console.log('  Email:    demo@student.com');
    console.log('  Password: demo123456');
    console.log('========================================\n');

    await mongoose.disconnect();
    console.log('MongoDB disconnected.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedDatabase();
