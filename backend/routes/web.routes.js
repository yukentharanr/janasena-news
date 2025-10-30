const express = require('express');
const router = express.Router();
const Post = require('../models/post.model');

// Get single post as HTML page with Open Graph meta tags
router.get('/news/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).send(`
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <title>Post Not Found - JanaSena News</title>
          </head>
          <body>
            <h1>Post Not Found</h1>
            <p>The news post you're looking for doesn't exist.</p>
          </body>
        </html>
      `);
    }

    // Increment view count
    post.views += 1;
    await post.save();

    // Generate HTML with Open Graph meta tags for rich preview
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  
  <!-- Primary Meta Tags -->
  <title>${post.title} - JanaSena News</title>
  <meta name="title" content="${post.title}">
  <meta name="description" content="${post.content.substring(0, 200)}...">
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="article">
  <meta property="og:url" content="${req.protocol}://${req.get('host')}/news/${post._id}">
  <meta property="og:title" content="${post.title}">
  <meta property="og:description" content="${post.content.substring(0, 200)}...">
  <meta property="og:image" content="${post.mediaUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  
  <!-- Twitter -->
  <meta property="twitter:card" content="summary_large_image">
  <meta property="twitter:url" content="${req.protocol}://${req.get('host')}/news/${post._id}">
  <meta property="twitter:title" content="${post.title}">
  <meta property="twitter:description" content="${post.content.substring(0, 200)}...">
  <meta property="twitter:image" content="${post.mediaUrl}">
  
  <!-- WhatsApp -->
  <meta property="og:site_name" content="JanaSena News">
  <meta property="article:published_time" content="${post.createdAt}">
  
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      padding: 20px;
    }
    
    .container {
      max-width: 800px;
      margin: 0 auto;
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    
    .header {
      background: linear-gradient(135deg, #E31E24 0%, #C41E3A 100%);
      color: white;
      padding: 30px;
      text-align: center;
    }
    
    .header h1 {
      font-size: 28px;
      margin-bottom: 10px;
      text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
    }
    
    .header .logo {
      font-size: 20px;
      font-weight: bold;
      opacity: 0.9;
    }
    
    .media-container {
      width: 100%;
      background: #000;
      position: relative;
    }
    
    .media-container img,
    .media-container video {
      width: 100%;
      height: auto;
      display: block;
    }
    
    .content {
      padding: 30px;
    }
    
    .title {
      font-size: 32px;
      font-weight: bold;
      color: #1a1a1a;
      margin-bottom: 20px;
      line-height: 1.3;
    }
    
    .meta {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
      color: #666;
      font-size: 14px;
    }
    
    .meta-item {
      display: flex;
      align-items: center;
      gap: 5px;
    }
    
    .description {
      font-size: 18px;
      line-height: 1.8;
      color: #333;
      margin-bottom: 30px;
      white-space: pre-wrap;
    }
    
    .stats {
      display: flex;
      gap: 30px;
      padding: 20px;
      background: #f5f5f5;
      border-radius: 10px;
      margin-bottom: 20px;
    }
    
    .stat {
      text-align: center;
    }
    
    .stat-value {
      font-size: 24px;
      font-weight: bold;
      color: #E31E24;
    }
    
    .stat-label {
      font-size: 12px;
      color: #666;
      text-transform: uppercase;
    }
    
    .footer {
      text-align: center;
      padding: 30px;
      background: #f9f9f9;
      border-top: 1px solid #eee;
    }
    
    .download-app {
      display: inline-block;
      background: linear-gradient(135deg, #E31E24 0%, #C41E3A 100%);
      color: white;
      padding: 15px 40px;
      border-radius: 50px;
      text-decoration: none;
      font-weight: bold;
      font-size: 16px;
      box-shadow: 0 4px 15px rgba(227, 30, 36, 0.3);
      transition: transform 0.2s;
    }
    
    .download-app:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(227, 30, 36, 0.4);
    }
    
    @media (max-width: 768px) {
      body {
        padding: 0;
      }
      
      .container {
        border-radius: 0;
      }
      
      .title {
        font-size: 24px;
      }
      
      .description {
        font-size: 16px;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="logo">🏛️ JanaSena News</div>
      <h1>Latest News & Updates</h1>
    </div>
    
    <div class="media-container">
      ${post.mediaType === 'video' 
        ? `<video controls poster="${post.mediaUrl}">
             <source src="${post.mediaUrl}" type="video/mp4">
             Your browser does not support the video tag.
           </video>`
        : `<img src="${post.mediaUrl}" alt="${post.title}">`
      }
    </div>
    
    <div class="content">
      <h2 class="title">${post.title}</h2>
      
      <div class="meta">
        <div class="meta-item">
          📅 ${new Date(post.createdAt).toLocaleDateString('en-IN', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
          })}
        </div>
        <div class="meta-item">
          🕒 ${new Date(post.createdAt).toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </div>
      </div>
      
      <div class="stats">
        <div class="stat">
          <div class="stat-value">${post.views.toLocaleString()}</div>
          <div class="stat-label">Views</div>
        </div>
        <div class="stat">
          <div class="stat-value">${post.likes.toLocaleString()}</div>
          <div class="stat-label">Likes</div>
        </div>
        <div class="stat">
          <div class="stat-value">${post.shares.toLocaleString()}</div>
          <div class="stat-label">Shares</div>
        </div>
      </div>
      
      <div class="description">${post.content}</div>
    </div>
    
    <div class="footer">
      <p style="margin-bottom: 20px; color: #666;">
        Get the latest JanaSena news and updates on your mobile
      </p>
      <a href="#" class="download-app">📱 Download JanaSena News App</a>
      <p style="margin-top: 20px; font-size: 12px; color: #999;">
        © ${new Date().getFullYear()} JanaSena News. All rights reserved.
      </p>
    </div>
  </div>
</body>
</html>
    `;

    res.send(html);
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8">
          <title>Error - JanaSena News</title>
        </head>
        <body>
          <h1>Error</h1>
          <p>Something went wrong. Please try again later.</p>
        </body>
      </html>
    `);
  }
});

module.exports = router;
