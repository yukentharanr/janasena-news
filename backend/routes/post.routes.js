const express = require('express');
const router = express.Router();
const {
  getAllPosts,
  getPost,
  createPost,
  updatePost,
  deletePost,
  incrementShares,
  getAdminPosts
} = require('../controllers/post.controller');
const { protect } = require('../middleware/auth.middleware');
const { postValidation, validate } = require('../middleware/validation.middleware');
const { upload } = require('../config/upload.config');

// Public routes
router.get('/', getAllPosts);
router.get('/:id', getPost);
router.post('/:id/share', incrementShares);

// Protected routes (Admin only)
router.post(
  '/',
  protect,
  upload.single('media'),
  postValidation,
  validate,
  createPost
);

router.put(
  '/:id',
  protect,
  upload.single('media'),
  updatePost
);

router.delete('/:id', protect, deletePost);
router.get('/admin/my-posts', protect, getAdminPosts);

module.exports = router;
