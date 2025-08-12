const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  avatar: {
    type: String,
    default: ''
  },
  banner: {
    type: String,
    default: ''
  },
  
  // Team Details
  category: {
    type: String,
    required: true,
    enum: ['Software Development', 'Design', 'Marketing', 'Esports', 'Content Creation', 'Research', 'Other']
  },
  tags: [String],
  visibility: {
    type: String,
    enum: ['public', 'private', 'invite-only'],
    default: 'public'
  },
  maxMembers: {
    type: Number,
    default: 10,
    min: 2,
    max: 100
  },
  
  // Owner & Members
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  members: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    role: {
      type: String,
      required: true
    },
    permissions: {
      canInvite: { type: Boolean, default: false },
      canKick: { type: Boolean, default: false },
      canManageProjects: { type: Boolean, default: false },
      canEditTeam: { type: Boolean, default: false }
    },
    joinedAt: {
      type: Date,
      default: Date.now
    },
    status: {
      type: String,
      enum: ['active', 'inactive'],
      default: 'active'
    }
  }],
  
  // Available Roles
  availableRoles: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      maxlength: 300
    },
    requirements: [String],
    skillsNeeded: [String],
    isOpen: {
      type: Boolean,
      default: true
    },
    maxPositions: {
      type: Number,
      default: 1
    },
    filledPositions: {
      type: Number,
      default: 0
    }
  }],
  
  // Applications
  applications: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    role: {
      type: String,
      required: true
    },
    message: {
      type: String,
      maxlength: 500
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending'
    },
    appliedAt: {
      type: Date,
      default: Date.now
    },
    reviewedAt: Date,
    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],
  
  // Team Stats
  stats: {
    totalProjects: {
      type: Number,
      default: 0
    },
    completedProjects: {
      type: Number,
      default: 0
    },
    activeProjects: {
      type: Number,
      default: 0
    },
    totalEarnings: {
      type: Number,
      default: 0
    }
  },
  
  // Settings
  settings: {
    allowDirectApplications: {
      type: Boolean,
      default: true
    },
    requireApproval: {
      type: Boolean,
      default: true
    },
    autoAcceptSkills: [String] // Auto-accept applications with these skills
  },
  
  // Status
  isActive: {
    type: Boolean,
    default: true
  },
  
  // Social Links
  socialLinks: {
    website: { type: String, default: '' },
    github: { type: String, default: '' },
    discord: { type: String, default: '' },
    slack: { type: String, default: '' }
  }
}, {
  timestamps: true
});

// Indexes
teamSchema.index({ name: 'text', description: 'text' });
teamSchema.index({ category: 1 });
teamSchema.index({ tags: 1 });
teamSchema.index({ owner: 1 });
teamSchema.index({ visibility: 1 });
teamSchema.index({ createdAt: -1 });
teamSchema.index({ 'members.user': 1 });

// Virtual for member count
teamSchema.virtual('memberCount').get(function() {
  return this.members ? this.members.length : 0;
});

// Virtual for available spots
teamSchema.virtual('availableSpots').get(function() {
  return this.maxMembers - this.memberCount;
});

// Methods
teamSchema.methods.isMember = function(userId) {
  return this.members.some(member => member.user.toString() === userId.toString());
};

teamSchema.methods.isOwner = function(userId) {
  return this.owner.toString() === userId.toString();
};

teamSchema.methods.getMemberRole = function(userId) {
  const member = this.members.find(member => member.user.toString() === userId.toString());
  return member ? member.role : null;
};

teamSchema.methods.canUserManage = function(userId) {
  if (this.isOwner(userId)) return true;
  
  const member = this.members.find(member => member.user.toString() === userId.toString());
  return member && member.permissions.canEditTeam;
};

teamSchema.methods.addMember = function(userId, role, permissions = {}) {
  if (this.isMember(userId)) {
    throw new Error('User is already a member of this team');
  }
  
  if (this.memberCount >= this.maxMembers) {
    throw new Error('Team is at maximum capacity');
  }
  
  this.members.push({
    user: userId,
    role,
    permissions: {
      canInvite: permissions.canInvite || false,
      canKick: permissions.canKick || false,
      canManageProjects: permissions.canManageProjects || false,
      canEditTeam: permissions.canEditTeam || false
    }
  });
  
  // Update role filled positions
  const availableRole = this.availableRoles.find(r => r.title === role);
  if (availableRole) {
    availableRole.filledPositions += 1;
    if (availableRole.filledPositions >= availableRole.maxPositions) {
      availableRole.isOpen = false;
    }
  }
};

teamSchema.methods.removeMember = function(userId) {
  const memberIndex = this.members.findIndex(member => member.user.toString() === userId.toString());
  
  if (memberIndex === -1) {
    throw new Error('User is not a member of this team');
  }
  
  const member = this.members[memberIndex];
  
  // Update role filled positions
  const availableRole = this.availableRoles.find(r => r.title === member.role);
  if (availableRole) {
    availableRole.filledPositions = Math.max(0, availableRole.filledPositions - 1);
    if (availableRole.filledPositions < availableRole.maxPositions) {
      availableRole.isOpen = true;
    }
  }
  
  this.members.splice(memberIndex, 1);
};

// Clean up for JSON responses
teamSchema.methods.toJSON = function() {
  const teamObject = this.toObject();
  teamObject.memberCount = this.memberCount;
  teamObject.availableSpots = this.availableSpots;
  return teamObject;
};

module.exports = mongoose.model('Team', teamSchema);