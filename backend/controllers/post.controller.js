const Post = require('../models/post.model');
const { deleteFile } = require('../config/upload.config');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
exports.getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const query = { isPublished: true };

    // Search functionality
    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    const posts = await Post.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments(query);

    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get single post
// @route   GET /api/posts/:id
// @access  Public
exports.getPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
      .populate('createdBy', 'name email');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Increment views
    await post.incrementViews();

    res.status(200).json({
      success: true,
      data: post
    });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Create new post
// @route   POST /api/posts
// @access  Private (Admin)
exports.createPost = async (req, res) => {
  try {
    const { title, content, mediaType, tags } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Media file is required'
      });
    }

    // Create media URL for local storage using request host
    const protocol = req.protocol;
    const host = req.get('host');
    const mediaUrl = `${protocol}://${host}/uploads/${req.file.filename}`;
    
    const post = await Post.create({
      title,
      content,
      mediaUrl: mediaUrl,
      mediaType,
      createdBy: req.admin.id,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : []
    });

    const populatedPost = await Post.findById(post._id)
      .populate('createdBy', 'name email');

    res.status(201).json({
      success: true,
      message: 'Post created successfully',
      data: populatedPost
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Update post
// @route   PUT /api/posts/:id
// @access  Private (Admin)
exports.updatePost = async (req, res) => {
  try {
    let post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const { title, content, mediaType, tags, isPublished } = req.body;

    // If new media file uploaded, delete old one
    if (req.file) {
      await deleteFile(post.mediaUrl);
      const protocol = req.protocol;
      const host = req.get('host');
      const mediaUrl = `${protocol}://${host}/uploads/${req.file.filename}`;
      post.mediaUrl = mediaUrl;
      post.mediaType = mediaType;
    }

    post.title = title || post.title;
    post.content = content || post.content;
    post.isPublished = isPublished !== undefined ? isPublished : post.isPublished;
    
    if (tags) {
      post.tags = tags.split(',').map(tag => tag.trim());
    }

    await post.save();

    const updatedPost = await Post.findById(post._id)
      .populate('createdBy', 'name email');

    res.status(200).json({
      success: true,
      message: 'Post updated successfully',
      data: updatedPost
    });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private (Admin)
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Delete media file
    await deleteFile(post.mediaUrl);

    await post.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Increment post shares
// @route   POST /api/posts/:id/share
// @access  Public
exports.incrementShares = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    await post.incrementShares();

    res.status(200).json({
      success: true,
      message: 'Share count updated'
    });
  } catch (error) {
    console.error('Increment shares error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

// @desc    Get admin posts
// @route   GET /api/posts/admin/my-posts
// @access  Private (Admin)
exports.getAdminPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const posts = await Post.find({ createdBy: req.admin.id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments({ createdBy: req.admin.id });

    res.status(200).json({
      success: true,
      data: posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Get admin posts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};
