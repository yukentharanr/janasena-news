const mongoose = require('mongoose');
const Post = require('../models/Post.model');
const Admin = require('../models/Admin.model');
require('dotenv').config();

const verifyPosts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB connected\n');

    const posts = await Post.find().sort({ createdAt: -1 }).populate('createdBy', 'name email');
    
    console.log(`📊 Total Posts: ${posts.length}\n`);
    
    if (posts.length === 0) {
      console.log('❌ No posts found. Run "npm run seed:posts" to add sample data.');
    } else {
      console.log('✅ Posts in database:\n');
      posts.forEach((post, index) => {
        console.log(`${index + 1}. ${post.title}`);
        console.log(`   Created by: ${post.createdBy?.name || 'Unknown'}`);
        console.log(`   Tags: ${post.tags.join(', ')}`);
        console.log(`   Published: ${post.isPublished ? 'Yes' : 'No'}`);
        console.log(`   Views: ${post.views} | Shares: ${post.shares}`);
        console.log(`   Created: ${post.createdAt.toLocaleDateString()}\n`);
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

verifyPosts();
