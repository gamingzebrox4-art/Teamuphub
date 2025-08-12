const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },
  description: {
    type: String,
    required: true,
    maxlength: 5000
  },
  shortDescription: {
    type: String,
    maxlength: 200
  },
  
  // Project Details
  category: {
    type: String,
    required: true,
    enum: [
      'Web Development',
      'Mobile Development',
      'UI/UX Design',
      'Graphic Design',
      'Content Writing',
      'Digital Marketing',
      'Data Analysis',
      'AI/ML',
      'DevOps',
      'Game Development',
      'Other'
    ]
  },
  subcategory: String,
  tags: [String],
  
  // Client Info
  client: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Budget & Timeline
  budget: {
    type: {
      type: String,
      enum: ['fixed', 'hourly'],
      required: true
    },
    amount: {
      min: Number,
      max: Number
    },
    currency: {
      type: String,
      default: 'USD'
    }
  },
  timeline: {
    duration: {
      type: Number, // in days
      required: true
    },
    startDate: Date,
    endDate: Date,
    isFlexible: {
      type: Boolean,
      default: false
    }
  },
  
  // Requirements
  skillsRequired: [{
    name: String,
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'Expert']
    },
    isRequired: {
      type: Boolean,
      default: true
    }
  }],
  experienceLevel: {
    type: String,
    enum: ['Entry Level', 'Intermediate', 'Expert'],
    required: true
  },
  
  // Project Scope
  scope: {
    type: String,
    enum: ['Small', 'Medium', 'Large'],
    required: true
  },
  complexity: {
    type: String,
    enum: ['Simple', 'Moderate', 'Complex'],
    required: true
  },
  
  // Deliverables
  deliverables: [{
    title: String,
    description: String,
    dueDate: Date
  }],
  
  // Attachments
  attachments: [{
    filename: String,
    url: String,
    fileType: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Status & Workflow
  status: {
    type: String,
    enum: ['draft', 'open', 'in_progress', 'review', 'completed', 'cancelled'],
    default: 'draft'
  },
  visibility: {
    type: String,
    enum: ['public', 'private', 'invite-only'],
    default: 'public'
  },
  
  // Bidding
  bidsAllowed: {
    type: Boolean,
    default: true
  },
  maxBids: {
    type: Number,
    default: 50
  },
  biddingDeadline: Date,
  
  // Selected Freelancer/Team
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  assignedTeam: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Team'
  },
  selectedBid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bid'
  },
  
  // Project Progress
  progress: {
    percentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    milestones: [{
      title: String,
      description: String,
      dueDate: Date,
      completedDate: Date,
      status: {
        type: String,
        enum: ['pending', 'in_progress', 'completed'],
        default: 'pending'
      }
    }]
  },
  
  // Communication
  messages: [{
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    message: String,
    attachments: [String],
    timestamp: {
      type: Date,
      default: Date.now
    },
    isRead: {
      type: Boolean,
      default: false
    }
  }],
  
  // Reviews & Rating
  review: {
    clientReview: {
      rating: {
        type: Number,
        min: 1,
        max: 5
      },
      comment: String,
      reviewDate: Date
    },
    freelancerReview: {
      rating: {
        type: Number,
        min: 1,
        max: 5
      },
      comment: String,
      reviewDate: Date
    }
  },
  
  // Payment
  payment: {
    amount: Number,
    currency: {
      type: String,
      default: 'USD'
    },
    status: {
      type: String,
      enum: ['pending', 'escrowed', 'released', 'disputed'],
      default: 'pending'
    },
    paidAt: Date,
    paymentMethod: String
  },
  
  // Analytics
  analytics: {
    views: {
      type: Number,
      default: 0
    },
    uniqueViews: {
      type: Number,
      default: 0
    },
    bidCount: {
      type: Number,
      default: 0
    },
    avgBidAmount: {
      type: Number,
      default: 0
    }
  },
  
  // Flags
  isFeatured: {
    type: Boolean,
    default: false
  },
  isUrgent: {
    type: Boolean,
    default: false
  },
  isRemote: {
    type: Boolean,
    default: true
  },
  
  // Location (if not remote)
  location: {
    country: String,
    city: String,
    timezone: String
  }
}, {
  timestamps: true
});

// Indexes
projectSchema.index({ title: 'text', description: 'text', tags: 'text' });
projectSchema.index({ category: 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ client: 1 });
projectSchema.index({ 'budget.amount.min': 1, 'budget.amount.max': 1 });
projectSchema.index({ createdAt: -1 });
projectSchema.index({ biddingDeadline: 1 });
projectSchema.index({ 'skillsRequired.name': 1 });

// Virtual for days remaining
projectSchema.virtual('daysRemaining').get(function() {
  if (!this.biddingDeadline) return null;
  const now = new Date();
  const deadline = new Date(this.biddingDeadline);
  const diffTime = deadline - now;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
});

// Virtual for budget display
projectSchema.virtual('budgetDisplay').get(function() {
  if (!this.budget || !this.budget.amount) return 'Budget not specified';
  
  const { type, amount, currency } = this.budget;
  const symbol = currency === 'USD' ? '$' : currency;
  
  if (type === 'fixed') {
    if (amount.min === amount.max) {
      return `${symbol}${amount.min}`;
    }
    return `${symbol}${amount.min} - ${symbol}${amount.max}`;
  } else {
    return `${symbol}${amount.min} - ${symbol}${amount.max}/hr`;
  }
});

// Methods
projectSchema.methods.canUserBid = function(userId) {
  // Can't bid on own project
  if (this.client.toString() === userId.toString()) return false;
  
  // Check if bidding is allowed
  if (!this.bidsAllowed) return false;
  
  // Check if project is open for bidding
  if (this.status !== 'open') return false;
  
  // Check bidding deadline
  if (this.biddingDeadline && new Date() > this.biddingDeadline) return false;
  
  return true;
};

projectSchema.methods.canUserView = function(userId) {
  // Public projects can be viewed by anyone
  if (this.visibility === 'public') return true;
  
  // Private projects can only be viewed by client
  if (this.visibility === 'private') {
    return this.client.toString() === userId.toString();
  }
  
  // Invite-only projects - implement invite logic here
  if (this.visibility === 'invite-only') {
    return this.client.toString() === userId.toString();
  }
  
  return false;
};

projectSchema.methods.canUserEdit = function(userId) {
  return this.client.toString() === userId.toString();
};

projectSchema.methods.updateProgress = function(percentage) {
  this.progress.percentage = Math.min(100, Math.max(0, percentage));
  
  if (percentage === 100 && this.status === 'in_progress') {
    this.status = 'review';
  }
};

projectSchema.methods.addMessage = function(senderId, message, attachments = []) {
  this.messages.push({
    sender: senderId,
    message,
    attachments
  });
};

// Pre-save middleware
projectSchema.pre('save', function(next) {
  // Set short description if not provided
  if (!this.shortDescription && this.description) {
    this.shortDescription = this.description.substring(0, 200);
    if (this.description.length > 200) {
      this.shortDescription += '...';
    }
  }
  
  // Set end date based on start date and duration
  if (this.timeline.startDate && this.timeline.duration) {
    const endDate = new Date(this.timeline.startDate);
    endDate.setDate(endDate.getDate() + this.timeline.duration);
    this.timeline.endDate = endDate;
  }
  
  next();
});

// Clean up for JSON responses
projectSchema.methods.toJSON = function() {
  const projectObject = this.toObject();
  projectObject.daysRemaining = this.daysRemaining;
  projectObject.budgetDisplay = this.budgetDisplay;
  return projectObject;
};

module.exports = mongoose.model('Project', projectSchema);