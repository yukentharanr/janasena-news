const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Content is required'],
    trim: true
  },
  mediaUrl: {
    type: String,
    required: [true, 'Media URL is required']
  },
  mediaType: {
    type: String,
    required: [true, 'Media type is required'],
    enum: ['image', 'video']
  },
  thumbnailUrl: {
    type: String
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
    required: true
  },
  isPublished: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  shares: {
    type: Number,
    default: 0
  },
  tags: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

// Index for faster queries
postSchema.index({ createdAt: -1 });
postSchema.index({ isPublished: 1 });
postSchema.index({ title: 'text', content: 'text' });

// Increment views
postSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Increment likes
postSchema.methods.incrementLikes = function() {
  this.likes += 1;
  return this.save();
};

// Increment shares
postSchema.methods.incrementShares = function() {
  this.shares += 1;
  return this.save();
};

module.exports = mongoose.models.Post || mongoose.model('Post', postSchema);
