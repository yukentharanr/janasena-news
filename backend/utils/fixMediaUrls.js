const mongoose = require('mongoose');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => {
  console.error('❌ MongoDB connection error:', err);
  process.exit(1);
});

const Post = require('../models/post.model');

const fixMediaUrls = async () => {
  try {
    console.log('🔧 Fixing media URLs...\n');

    // Find all posts with localhost URLs
    const posts = await Post.find({
      mediaUrl: { $regex: /localhost|127\.0\.0\.1/ }
    });

    console.log(`Found ${posts.length} posts with localhost URLs\n`);

    if (posts.length === 0) {
      console.log('✅ No posts need fixing!');
      process.exit(0);
    }

    // Update each post
    for (const post of posts) {
      const oldUrl = post.mediaUrl;
      
      // Extract filename from URL
      const filename = oldUrl.split('/uploads/')[1];
      
      if (filename) {
        // Replace localhost with network IP
        const newUrl = `http://192.168.81.147:5000/uploads/${filename}`;
        
        post.mediaUrl = newUrl;
        await post.save();
        
        console.log(`✅ Fixed: ${post.title}`);
        console.log(`   Old: ${oldUrl}`);
        console.log(`   New: ${newUrl}\n`);
      }
    }

    console.log('✅ All media URLs fixed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error fixing URLs:', error);
    process.exit(1);
  }
};

// Run the fix
fixMediaUrls();
