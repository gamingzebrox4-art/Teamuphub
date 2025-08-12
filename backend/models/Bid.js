const mongoose = require('mongoose');

const bidSchema = new mongoose.Schema({
  project: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Project',
    required: true
  },
  bidder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  team: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Team'
  },
  
  // Bid Details
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  bidType: {
    type: String,
    enum: ['fixed', 'hourly'],
    required: true
  },
  
  // Timeline
  proposedDuration: {
    type: Number, // in days
    required: true
  },
  startDate: Date,
  
  // Proposal
  coverLetter: {
    type: String,
    required: true,
    maxlength: 2000
  },
  
  // Approach & Methodology
  approach: {
    type: String,
    maxlength: 1500
  },
  methodology: {
    type: String,
    maxlength: 1500
  },
  
  // Deliverables & Milestones
  proposedMilestones: [{
    title: String,
    description: String,
    duration: Number, // in days from start
    deliverable: String,
    amount: Number // portion of total amount
  }],
  
  // Skills & Experience
  relevantSkills: [String],
  portfolioItems: [{
    title: String,
    description: String,
    url: String,
    thumbnail: String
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
  
  // Status
  status: {
    type: String,
    enum: ['submitted', 'shortlisted', 'accepted', 'rejected', 'withdrawn'],
    default: 'submitted'
  },
  
  // Client Interaction
  clientViewed: {
    type: Boolean,
    default: false
  },
  clientViewedAt: Date,
  clientRating: {
    type: Number,
    min: 1,
    max: 5
  },
  clientFeedback: String,
  
  // Negotiation
  negotiations: [{
    party: {
      type: String,
      enum: ['client', 'bidder'],
      required: true
    },
    message: String,
    proposedChanges: {
      amount: Number,
      duration: Number,
      terms: String
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Contract Terms
  terms: {
    paymentSchedule: {
      type: String,
      enum: ['upfront', '50-50', 'milestone-based', 'on-completion'],
      default: 'milestone-based'
    },
    revisions: {
      type: Number,
      default: 3
    },
    additionalTerms: String
  },
  
  // Analytics
  analytics: {
    profileViews: {
      type: Number,
      default: 0
    },
    messagesSent: {
      type: Number,
      default: 0
    },
    responseTime: Number // in hours
  },
  
  // Flags
  isHighlighted: {
    type: Boolean,
    default: false
  },
  isPriority: {
    type: Boolean,
    default: false
  },
  
  // Timestamps for specific events
  submittedAt: {
    type: Date,
    default: Date.now
  },
  shortlistedAt: Date,
  acceptedAt: Date,
  rejectedAt: Date,
  withdrawnAt: Date
}, {
  timestamps: true
});

// Indexes
bidSchema.index({ project: 1, bidder: 1 }, { unique: true }); // One bid per project per bidder
bidSchema.index({ project: 1, status: 1 });
bidSchema.index({ bidder: 1, status: 1 });
bidSchema.index({ amount: 1 });
bidSchema.index({ submittedAt: -1 });
bidSchema.index({ status: 1, createdAt: -1 });

// Virtual for bid rank (based on amount, timeline, and other factors)
bidSchema.virtual('competitiveRank').get(function() {
  // This would be calculated based on various factors
  // For now, simple calculation based on amount and duration
  const amountScore = 1 / (this.amount || 1);
  const timeScore = 1 / (this.proposedDuration || 1);
  return (amountScore + timeScore) / 2;
});

// Virtual for response time in human readable format
bidSchema.virtual('responseTimeFormatted').get(function() {
  if (!this.analytics.responseTime) return 'N/A';
  
  const hours = this.analytics.responseTime;
  if (hours < 1) return `${Math.round(hours * 60)} minutes`;
  if (hours < 24) return `${Math.round(hours)} hours`;
  return `${Math.round(hours / 24)} days`;
});

// Methods
bidSchema.methods.canBeWithdrawn = function() {
  return ['submitted', 'shortlisted'].includes(this.status);
};

bidSchema.methods.canBeEdited = function() {
  return this.status === 'submitted';
};

bidSchema.methods.withdraw = function() {
  if (!this.canBeWithdrawn()) {
    throw new Error('Bid cannot be withdrawn in current status');
  }
  
  this.status = 'withdrawn';
  this.withdrawnAt = new Date();
};

bidSchema.methods.shortlist = function() {
  if (this.status !== 'submitted') {
    throw new Error('Only submitted bids can be shortlisted');
  }
  
  this.status = 'shortlisted';
  this.shortlistedAt = new Date();
};

bidSchema.methods.accept = function() {
  if (!['submitted', 'shortlisted'].includes(this.status)) {
    throw new Error('Bid cannot be accepted in current status');
  }
  
  this.status = 'accepted';
  this.acceptedAt = new Date();
};

bidSchema.methods.reject = function() {
  if (!['submitted', 'shortlisted'].includes(this.status)) {
    throw new Error('Bid cannot be rejected in current status');
  }
  
  this.status = 'rejected';
  this.rejectedAt = new Date();
};

bidSchema.methods.addNegotiation = function(party, message, proposedChanges = {}) {
  this.negotiations.push({
    party,
    message,
    proposedChanges
  });
};

bidSchema.methods.markAsViewed = function() {
  this.clientViewed = true;
  this.clientViewedAt = new Date();
};

// Pre-save middleware
bidSchema.pre('save', function(next) {
  // Calculate total milestone amounts
  if (this.proposedMilestones && this.proposedMilestones.length > 0) {
    const totalMilestoneAmount = this.proposedMilestones.reduce((sum, milestone) => {
      return sum + (milestone.amount || 0);
    }, 0);
    
    // Ensure milestone amounts don't exceed bid amount
    if (totalMilestoneAmount > this.amount) {
      const scaleFactor = this.amount / totalMilestoneAmount;
      this.proposedMilestones.forEach(milestone => {
        if (milestone.amount) {
          milestone.amount = Math.round(milestone.amount * scaleFactor * 100) / 100;
        }
      });
    }
  }
  
  next();
});

// Post-save middleware to update project analytics
bidSchema.post('save', async function(doc) {
  try {
    const Project = mongoose.model('Project');
    const project = await Project.findById(doc.project);
    
    if (project) {
      // Update bid count
      const bidCount = await mongoose.model('Bid').countDocuments({
        project: doc.project,
        status: { $nin: ['withdrawn'] }
      });
      
      // Update average bid amount
      const bids = await mongoose.model('Bid').find({
        project: doc.project,
        status: { $nin: ['withdrawn'] }
      }).select('amount');
      
      const avgBidAmount = bids.length > 0 
        ? bids.reduce((sum, bid) => sum + bid.amount, 0) / bids.length
        : 0;
      
      project.analytics.bidCount = bidCount;
      project.analytics.avgBidAmount = Math.round(avgBidAmount * 100) / 100;
      
      await project.save();
    }
  } catch (error) {
    console.error('Error updating project analytics:', error);
  }
});

// Clean up for JSON responses
bidSchema.methods.toJSON = function() {
  const bidObject = this.toObject();
  bidObject.competitiveRank = this.competitiveRank;
  bidObject.responseTimeFormatted = this.responseTimeFormatted;
  return bidObject;
};

module.exports = mongoose.model('Bid', bidSchema);