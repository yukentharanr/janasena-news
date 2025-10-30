# 🚀 Quick Start - Testing Sample Data

Your JanaSena News App is now populated with 10 sample news posts! Follow these steps to see them in action.

## ✅ What's Already Done

- ✅ 10 sample news posts added to database
- ✅ All posts have images, content, and tags
- ✅ Admin user created (admin@janasena.com)
- ✅ Backend API configured
- ✅ Frontend app ready to display posts

## 📱 View Sample Data in Mobile App

### Step 1: Start Backend Server
```bash
cd backend
npm run dev
```
✅ Server should start on `http://localhost:5000`

### Step 2: Update Frontend API URL (if needed)
1. Open `frontend/src/constants/config.js`
2. Update `API_URL` to your computer's IP address:
   ```javascript
   export const API_URL = 'http://YOUR_IP_ADDRESS:5000/api';
   ```
   - Find your IP: Run `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
   - Example: `http://192.168.1.100:5000/api`

### Step 3: Start Frontend App
```bash
cd frontend
npm start
```

### Step 4: Open in Expo Go
1. Scan QR code with Expo Go app (iOS/Android)
2. Wait for app to load
3. **You should see 10 news posts on the home screen!**

## 📰 What You'll See

### Home Screen Features:
- 📱 **News Feed** - 10 sample posts with images
- 🔄 **Pull to Refresh** - Swipe down to refresh
- ♾️ **Infinite Scroll** - Automatic loading
- 🎨 **Modern UI** - Gradient header, smooth animations

### Sample Posts Include:
1. Youth Empowerment Program
2. Farmers Rally in Vijayawada
3. Free Healthcare Initiative
4. Blood Donation Camp
5. School Infrastructure Demands
6. Environmental Protection Drive
7. Artisan Support Program
8. Women Empowerment Conference
9. Digital Literacy for Seniors
10. Fuel Price Protests

### Tap Any Post to See:
- 🖼️ **Full-screen image viewer**
- 📝 **Complete article content**
- 🏷️ **Tags** (youth, farmers, healthcare, etc.)
- 📤 **Share button** (WhatsApp, Facebook, Twitter)
- ⬇️ **Download option**
- 📊 **View and share counts**

## 🔐 Test Admin Features

### Login as Admin:
1. Tap the **person icon** (bottom-right FAB)
2. Login with:
   - **Email**: admin@janasena.com
   - **Password**: Admin@123
3. View admin dashboard with all posts
4. Edit, delete, or create new posts

## 🧪 Verify Data

### Check Database Posts:
```bash
cd backend
npm run verify:posts
```

### Test API Endpoints:
```bash
# Get all posts
curl http://localhost:5000/api/posts

# Health check
curl http://localhost:5000/api/health
```

## 🎯 Test Scenarios

### For End Users:
- ✅ Browse news feed
- ✅ Pull to refresh
- ✅ Tap post to view details
- ✅ View full-screen images
- ✅ Share to WhatsApp/Facebook/Twitter
- ✅ Download images
- ✅ Scroll through multiple posts

### For Admins:
- ✅ Login to admin panel
- ✅ View all posts in dashboard
- ✅ Edit existing posts
- ✅ Delete posts
- ✅ Create new posts with media upload

## 🔄 Re-seed Data

If you want to reset the sample data:
```bash
cd backend
npm run seed:posts
```

## 📊 Expected Results

### API Response Example:
```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "title": "JanaSena Party Launches New Youth Empowerment Program",
      "content": "JanaSena Party has announced...",
      "mediaUrl": "https://images.unsplash.com/...",
      "mediaType": "image",
      "tags": ["youth", "empowerment", "education"],
      "isPublished": true,
      "views": 0,
      "shares": 0,
      "createdAt": "2025-10-29T..."
    }
    // ... 9 more posts
  ],
  "pagination": {
    "page": 1,
    "pages": 1,
    "total": 10
  }
}
```

## 🐛 Troubleshooting

### No posts showing?
1. Check backend is running: `http://localhost:5000/api/health`
2. Verify posts exist: `npm run verify:posts`
3. Check frontend API_URL matches your IP
4. Check network connection between phone and computer

### Images not loading?
- Ensure internet connection (images from Unsplash)
- Check if URLs are accessible in browser

### Can't login as admin?
- Run: `cd backend && npm run seed:admin`
- Use: admin@janasena.com / Admin@123

## 🎉 Success Indicators

You'll know everything is working when:
- ✅ Home screen shows 10 news posts
- ✅ Each post has an image and title
- ✅ Tapping a post opens detail view
- ✅ Share button works
- ✅ Pull to refresh updates feed
- ✅ Admin login works
- ✅ Dashboard shows all posts

## 📝 Next Steps

1. **Test all features** - Browse, share, admin functions
2. **Customize sample data** - Edit `backend/utils/seedPosts.js`
3. **Add real content** - Upload actual news and images
4. **Deploy** - Follow deployment guide for production
5. **Share with users** - Build APK/IPA and distribute

---

**Need Help?** Check the main [README.md](README.md) or [SETUP_GUIDE.md](SETUP_GUIDE.md)
