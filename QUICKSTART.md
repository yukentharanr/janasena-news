# ⚡ Quick Start Guide - JanaSena News App

Get up and running in 5 minutes!

## 🎯 Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v16+) - Run `node --version`
- ✅ npm installed - Run `npm --version`
- ✅ Expo CLI - Run `npm install -g expo-cli`
- ✅ MongoDB Atlas account (free tier)
- ✅ AWS S3 account (or use local storage for testing)

---

## 🚀 5-Minute Setup

### Step 1: Create Project Structure (30 seconds)
```bash
cd "d:/janasena news"
setup.bat
```

### Step 2: Backend Setup (2 minutes)

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/janasena-news
JWT_SECRET=my_super_secret_key_12345
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret
AWS_REGION=us-east-1
AWS_BUCKET_NAME=janasena-news
```

Create admin and start:
```bash
npm run seed
npm run dev
```

✅ Backend running on http://localhost:5000

### Step 3: Frontend Setup (2 minutes)

Open new terminal:
```bash
cd frontend
npm install
```

Find your IP address:
- Windows: `ipconfig` (look for IPv4)
- Mac/Linux: `ifconfig` (look for inet)

Create `.env` file:
```env
API_URL=http://192.168.1.100:5000/api
```

Update `src/constants/config.js`:
```javascript
export const API_URL = 'http://192.168.1.100:5000/api'; // Your IP here
```

Start Expo:
```bash
npx expo start
```

### Step 4: Run on Device (30 seconds)

1. Install "Expo Go" from Play Store/App Store
2. Scan QR code from terminal
3. App loads on your phone!

---

## 🎉 You're Done!

### Test the App

**End User View:**
1. Browse news feed
2. Tap on any news item
3. View full content with media
4. Try the share button

**Admin Panel:**
1. Tap the person icon (bottom right)
2. Login with:
   - Email: `admin@janasena.com`
   - Password: `Admin@123`
3. Create your first post!

---

## 🔧 Quick Troubleshooting

### "Cannot connect to server"
```bash
# Make sure backend is running
cd backend
npm run dev

# Check if you can access: http://localhost:5000/api/health
```

### "Network request failed"
- Ensure phone and computer on same WiFi
- Use your computer's IP, not localhost
- Check firewall isn't blocking port 5000

### "MongoDB connection error"
- Verify MongoDB URI in backend/.env
- Check MongoDB Atlas IP whitelist (add 0.0.0.0/0 for testing)

### "Expo won't start"
```bash
# Clear cache and restart
npx expo start -c
```

---

## 📱 Next Steps

1. **Customize Branding**
   - Add your logo to `frontend/assets/`
   - Update colors in `frontend/src/constants/colors.js`

2. **Configure AWS S3**
   - Create S3 bucket
   - Set public read permissions
   - Update credentials in backend/.env

3. **Deploy**
   - Backend: Deploy to Render/Railway
   - Frontend: Build APK with `eas build`

4. **Read Full Docs**
   - [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup
   - [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - API reference
   - [FEATURES.md](FEATURES.md) - All features

---

## 💡 Pro Tips

- Use `npm run dev` for backend (auto-reload)
- Use Expo Go for instant testing
- Check backend logs for errors
- Test on real device for best experience
- Change admin password after first login!

---

## 🆘 Need Help?

- 📖 Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
- 🐛 Common issues in [README.md](README.md#-troubleshooting)
- 💬 Ask questions in GitHub Issues

---

**Happy Coding! 🚀**
