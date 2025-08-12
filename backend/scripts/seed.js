const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('../models/User');
const Team = require('../models/Team');
const Project = require('../models/Project');
const Bid = require('../models/Bid');

// Connect to database
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/teamuphub');
    console.log('✅ MongoDB connected for seeding');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Sample data
const sampleUsers = [
  {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'Password123',
    isEmailVerified: true,
    isActive: true,
    bio: 'Full-stack developer with 5+ years of experience in React and Node.js',
    title: 'Senior Full-Stack Developer',
    location: 'San Francisco, CA',
    skills: [
      { name: 'JavaScript', level: 'Expert' },
      { name: 'React', level: 'Expert' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'MongoDB', level: 'Advanced' }
    ],
    experience: '5-10 years',
    socialLinks: {
      github: 'https://github.com/johndoe',
      linkedin: 'https://linkedin.com/in/johndoe'
    }
  },
  {
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    password: 'Password123',
    isEmailVerified: true,
    isActive: true,
    bio: 'UI/UX Designer passionate about creating beautiful and user-friendly interfaces',
    title: 'Senior UI/UX Designer',
    location: 'New York, NY',
    skills: [
      { name: 'Figma', level: 'Expert' },
      { name: 'Adobe XD', level: 'Advanced' },
      { name: 'Photoshop', level: 'Advanced' },
      { name: 'User Research', level: 'Intermediate' }
    ],
    experience: '3-5 years',
    socialLinks: {
      portfolio: 'https://janesmith.design',
      linkedin: 'https://linkedin.com/in/janesmith'
    }
  },
  {
    firstName: 'Mike',
    lastName: 'Johnson',
    email: 'mike@example.com',
    password: 'Password123',
    isEmailVerified: true,
    isActive: true,
    bio: 'DevOps engineer with expertise in cloud infrastructure and automation',
    title: 'DevOps Engineer',
    location: 'Austin, TX',
    skills: [
      { name: 'AWS', level: 'Expert' },
      { name: 'Docker', level: 'Advanced' },
      { name: 'Kubernetes', level: 'Advanced' },
      { name: 'Terraform', level: 'Intermediate' }
    ],
    experience: '5-10 years'
  },
  {
    firstName: 'Sarah',
    lastName: 'Wilson',
    email: 'sarah@example.com',
    password: 'Password123',
    isEmailVerified: true,
    isActive: true,
    bio: 'Digital marketing specialist with focus on growth hacking and analytics',
    title: 'Digital Marketing Manager',
    location: 'Los Angeles, CA',
    skills: [
      { name: 'Google Analytics', level: 'Expert' },
      { name: 'Facebook Ads', level: 'Advanced' },
      { name: 'SEO', level: 'Advanced' },
      { name: 'Content Marketing', level: 'Advanced' }
    ],
    experience: '3-5 years'
  },
  {
    firstName: 'Alex',
    lastName: 'Chen',
    email: 'alex@example.com',
    password: 'Password123',
    isEmailVerified: true,
    isActive: true,
    bio: 'Mobile app developer specializing in React Native and Flutter',
    title: 'Mobile App Developer',
    location: 'Seattle, WA',
    skills: [
      { name: 'React Native', level: 'Expert' },
      { name: 'Flutter', level: 'Advanced' },
      { name: 'Swift', level: 'Intermediate' },
      { name: 'Kotlin', level: 'Intermediate' }
    ],
    experience: '1-3 years'
  }
];

const sampleTeams = [
  {
    name: 'InnovateTech Solutions',
    description: 'A dynamic team focused on building cutting-edge web applications using modern technologies. We specialize in React, Node.js, and cloud-native solutions.',
    category: 'Software Development',
    tags: ['React', 'Node.js', 'AWS', 'Microservices'],
    visibility: 'public',
    maxMembers: 8,
    availableRoles: [
      {
        title: 'Frontend Developer',
        description: 'Looking for a skilled React developer to join our frontend team',
        requirements: ['3+ years React experience', 'TypeScript knowledge'],
        skillsNeeded: ['React', 'TypeScript', 'CSS'],
        isOpen: true,
        maxPositions: 2,
        filledPositions: 0
      },
      {
        title: 'Backend Developer',
        description: 'Need an experienced Node.js developer for our API development',
        requirements: ['Node.js experience', 'Database design skills'],
        skillsNeeded: ['Node.js', 'MongoDB', 'API Design'],
        isOpen: true,
        maxPositions: 1,
        filledPositions: 0
      }
    ]
  },
  {
    name: 'Creative Design Studio',
    description: 'A creative team of designers and developers working on innovative digital experiences and brand identities.',
    category: 'Design',
    tags: ['UI/UX', 'Branding', 'Web Design', 'Mobile Design'],
    visibility: 'public',
    maxMembers: 6,
    availableRoles: [
      {
        title: 'UI/UX Designer',
        description: 'Seeking a creative designer with strong UX research skills',
        requirements: ['Portfolio required', 'Figma proficiency'],
        skillsNeeded: ['Figma', 'User Research', 'Prototyping'],
        isOpen: true,
        maxPositions: 1,
        filledPositions: 0
      }
    ]
  },
  {
    name: 'GameDev Warriors',
    description: 'Indie game development team creating immersive gaming experiences for mobile and PC platforms.',
    category: 'Content Creation',
    tags: ['Game Development', 'Unity', 'C#', 'Mobile Games'],
    visibility: 'public',
    maxMembers: 10,
    availableRoles: [
      {
        title: 'Game Developer',
        description: 'Unity developer needed for mobile game development',
        requirements: ['Unity experience', 'C# programming'],
        skillsNeeded: ['Unity', 'C#', 'Game Design'],
        isOpen: true,
        maxPositions: 2,
        filledPositions: 0
      }
    ]
  }
];

const sampleProjects = [
  {
    title: 'E-commerce Website Development',
    description: 'Looking for a full-stack developer to build a modern e-commerce website with React frontend and Node.js backend. The project includes user authentication, product catalog, shopping cart, and payment integration.',
    shortDescription: 'Build a modern e-commerce website with React and Node.js',
    category: 'Web Development',
    tags: ['React', 'Node.js', 'E-commerce', 'Payment Integration'],
    budget: {
      type: 'fixed',
      amount: { min: 3000, max: 5000 },
      currency: 'USD'
    },
    timeline: {
      duration: 45,
      isFlexible: true
    },
    skillsRequired: [
      { name: 'React', level: 'Advanced', isRequired: true },
      { name: 'Node.js', level: 'Advanced', isRequired: true },
      { name: 'MongoDB', level: 'Intermediate', isRequired: true },
      { name: 'Payment APIs', level: 'Intermediate', isRequired: false }
    ],
    experienceLevel: 'Intermediate',
    scope: 'Medium',
    complexity: 'Moderate',
    deliverables: [
      {
        title: 'Frontend Development',
        description: 'Complete React frontend with responsive design'
      },
      {
        title: 'Backend API',
        description: 'RESTful API with authentication and payment processing'
      },
      {
        title: 'Database Design',
        description: 'MongoDB schema design and implementation'
      }
    ],
    status: 'open',
    bidsAllowed: true,
    maxBids: 30,
    biddingDeadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000) // 14 days from now
  },
  {
    title: 'Mobile App UI/UX Design',
    description: 'Need a talented designer to create a modern and intuitive UI/UX design for a fitness tracking mobile app. The design should be clean, motivating, and user-friendly.',
    shortDescription: 'Design UI/UX for a fitness tracking mobile app',
    category: 'UI/UX Design',
    tags: ['Mobile Design', 'Fitness App', 'UI/UX', 'Figma'],
    budget: {
      type: 'fixed',
      amount: { min: 1500, max: 2500 },
      currency: 'USD'
    },
    timeline: {
      duration: 21,
      isFlexible: false
    },
    skillsRequired: [
      { name: 'Figma', level: 'Advanced', isRequired: true },
      { name: 'Mobile Design', level: 'Advanced', isRequired: true },
      { name: 'User Research', level: 'Intermediate', isRequired: false }
    ],
    experienceLevel: 'Intermediate',
    scope: 'Small',
    complexity: 'Simple',
    deliverables: [
      {
        title: 'Wireframes',
        description: 'Complete app wireframes and user flow'
      },
      {
        title: 'High-fidelity Designs',
        description: 'Pixel-perfect UI designs for all screens'
      },
      {
        title: 'Design System',
        description: 'Component library and style guide'
      }
    ],
    status: 'open',
    bidsAllowed: true,
    maxBids: 20,
    biddingDeadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000) // 10 days from now
  },
  {
    title: 'DevOps Infrastructure Setup',
    description: 'Looking for a DevOps expert to set up CI/CD pipeline and cloud infrastructure for a microservices application. Experience with AWS, Docker, and Kubernetes required.',
    shortDescription: 'Set up CI/CD pipeline and cloud infrastructure',
    category: 'DevOps',
    tags: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
    budget: {
      type: 'hourly',
      amount: { min: 50, max: 80 },
      currency: 'USD'
    },
    timeline: {
      duration: 30,
      isFlexible: true
    },
    skillsRequired: [
      { name: 'AWS', level: 'Expert', isRequired: true },
      { name: 'Docker', level: 'Advanced', isRequired: true },
      { name: 'Kubernetes', level: 'Advanced', isRequired: true },
      { name: 'Terraform', level: 'Intermediate', isRequired: false }
    ],
    experienceLevel: 'Expert',
    scope: 'Large',
    complexity: 'Complex',
    deliverables: [
      {
        title: 'Infrastructure as Code',
        description: 'Terraform scripts for AWS infrastructure'
      },
      {
        title: 'CI/CD Pipeline',
        description: 'Automated deployment pipeline'
      },
      {
        title: 'Monitoring Setup',
        description: 'Application and infrastructure monitoring'
      }
    ],
    status: 'open',
    bidsAllowed: true,
    maxBids: 15,
    biddingDeadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Team.deleteMany({});
    await Project.deleteMany({});
    await Bid.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create users
    const users = [];
    for (const userData of sampleUsers) {
      const hashedPassword = await bcrypt.hash(userData.password, 12);
      const user = await User.create({
        ...userData,
        password: hashedPassword
      });
      users.push(user);
    }
    console.log(`👥 Created ${users.length} users`);

    // Create teams
    const teams = [];
    for (let i = 0; i < sampleTeams.length; i++) {
      const teamData = sampleTeams[i];
      const owner = users[i]; // Assign different owners
      
      const team = await Team.create({
        ...teamData,
        owner: owner._id
      });
      
      // Update user's teamsOwned
      owner.teamsOwned.push(team._id);
      await owner.save();
      
      teams.push(team);
    }
    console.log(`🏢 Created ${teams.length} teams`);

    // Create projects
    const projects = [];
    for (let i = 0; i < sampleProjects.length; i++) {
      const projectData = sampleProjects[i];
      const client = users[i]; // Assign different clients
      
      const project = await Project.create({
        ...projectData,
        client: client._id
      });
      
      projects.push(project);
    }
    console.log(`📋 Created ${projects.length} projects`);

    // Create sample bids
    const sampleBids = [
      {
        project: projects[0]._id,
        bidder: users[1]._id,
        amount: 3500,
        bidType: 'fixed',
        proposedDuration: 40,
        coverLetter: 'I am excited to work on your e-commerce project. With 5+ years of experience in React and Node.js, I can deliver a high-quality solution within your timeline.',
        approach: 'I will start with a detailed project analysis, then create wireframes and prototypes before beginning development.',
        relevantSkills: ['React', 'Node.js', 'MongoDB', 'Stripe Integration'],
        proposedMilestones: [
          {
            title: 'Project Setup & Planning',
            description: 'Set up development environment and create project structure',
            duration: 5,
            amount: 700
          },
          {
            title: 'Frontend Development',
            description: 'Complete React frontend with all pages and components',
            duration: 20,
            amount: 1400
          },
          {
            title: 'Backend API Development',
            description: 'Build RESTful API with authentication and payment integration',
            duration: 15,
            amount: 1400
          }
        ]
      },
      {
        project: projects[1]._id,
        bidder: users[3]._id,
        amount: 2000,
        bidType: 'fixed',
        proposedDuration: 18,
        coverLetter: 'I would love to design your fitness app! I specialize in mobile UI/UX design and have worked on several successful fitness applications.',
        approach: 'I will conduct user research, create wireframes, then design high-fidelity mockups with a complete design system.',
        relevantSkills: ['Figma', 'Mobile Design', 'User Research', 'Prototyping']
      }
    ];

    const bids = [];
    for (const bidData of sampleBids) {
      const bid = await Bid.create(bidData);
      bids.push(bid);
    }
    console.log(`💰 Created ${bids.length} bids`);

    console.log('✅ Database seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`   Users: ${users.length}`);
    console.log(`   Teams: ${teams.length}`);
    console.log(`   Projects: ${projects.length}`);
    console.log(`   Bids: ${bids.length}`);
    
    console.log('\n🔐 Sample Login Credentials:');
    console.log('   Email: john@example.com | Password: Password123');
    console.log('   Email: jane@example.com | Password: Password123');
    console.log('   Email: mike@example.com | Password: Password123');
    
  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔌 Database connection closed');
  }
};

// Run seeding
if (require.main === module) {
  connectDB().then(seedDatabase);
}

module.exports = { seedDatabase };