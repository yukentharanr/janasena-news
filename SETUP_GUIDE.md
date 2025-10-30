# 🚀 JanaSena News App - Complete Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Configuration](#configuration)
5. [Running the Application](#running-the-application)
6. [Deployment](#deployment)

---

## ✅ Prerequisites

### Required Software
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB Atlas Account** - [Sign Up](https://www.mongodb.com/cloud/atlas)
- **AWS Account** (for S3 storage) - [Sign Up](https://aws.amazon.com/)
- **Expo CLI** - Install with: `npm install -g expo-cli`
- **Android Studio** or **Xcode** (for mobile testing)

### Optional
- **Postman** (for API testing)
- **MongoDB Compass** (for database management)

---

## 🔧 Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the `backend` directory:

```bash
cp .env.example .env
```

Edit `.env` with your credentials:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database (MongoDB Atlas)
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/janasena-news?retryWrites=true&w=majority

# JWT Secret (Generate a strong random string)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# AWS S3 Configuration
AWS_ACCESS_KEY_ID=your_aws_access_key_id
AWS_SECRET_ACCESS_KEY=your_aws_secret_access_key
AWS_REGION=us-east-1
AWS_BUCKET_NAME=janasena-news-media

# Admin Credentials
ADMIN_EMAIL=admin@janasena.com
ADMIN_PASSWORD=Admin@123
ADMIN_NAME=JanaSena Admin
```

### Step 4: Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for all IPs)
5. Get your connection string and update `MONGODB_URI` in `.env`

### Step 5: Set Up AWS S3

1. Go to [AWS Console](https://console.aws.amazon.com/)
2. Create an S3 bucket (e.g., `janasena-news-media`)
3. Set bucket permissions to public read
4. Create IAM user with S3 access
5. Get Access Key ID and Secret Access Key
6. Update AWS credentials in `.env`

**S3 Bucket Policy Example:**
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::janasena-news-media/*"
    }
  ]
}
```

### Step 6: Seed Admin User
```bash
npm run seed
```

This will create the default admin account.

### Step 7: Start Backend Server
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Backend should now be running on `http://localhost:5000`

### Step 8: Test API
Visit `http://localhost:5000/api/health` - You should see:
```json
{
  "status": "OK",
  "message": "JanaSena News API is running",
  "timestamp": "2025-10-23T13:08:00.000Z"
}
```

---

## 📱 Frontend Setup

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment Variables
Create a `.env` file in the `frontend` directory:

```bash
cp .env.example .env
```

**Important:** Update the API_URL with your computer's local IP address:

```env
# Find your IP address:
# Windows: ipconfig
# Mac/Linux: ifconfig

API_URL=http://192.168.1.100:5000/api
```

Update `src/constants/config.js` with the same IP:
```javascript
export const API_URL = 'http://192.168.1.100:5000/api';
```

### Step 4: Start Expo Development Server
```bash
npx expo start
```

### Step 5: Run on Device/Emulator

**Option 1: Physical Device**
1. Install "Expo Go" app from Play Store/App Store
2. Scan the QR code shown in terminal
3. App will load on your device

**Option 2: Android Emulator**
1. Press `a` in the terminal
2. Android emulator will launch

**Option 3: iOS Simulator (Mac only)**
1. Press `i` in the terminal
2. iOS simulator will launch

---

## ⚙️ Configuration

### Backend Configuration

**Port Configuration** (`backend/server.js`):
```javascript
const PORT = process.env.PORT || 5000;
```

**CORS Configuration** (`backend/server.js`):
```javascript
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://yourdomain.com'] 
    : '*',
  credentials: true
}));
```

### Frontend Configuration

**API URL** (`frontend/src/constants/config.js`):
```javascript
export const API_URL = 'http://YOUR_IP:5000/api';
```

**App Colors** (`frontend/src/constants/colors.js`):
Customize JanaSena brand colors as needed.

---

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npx expo start
```

### Default Credentials

**Admin Login:**
- Email: `admin@janasena.com`
- Password: `Admin@123`

⚠️ **Change these credentials after first login!**

---

## 🌐 Deployment

### Backend Deployment

**Option 1: Render**
1. Push code to GitHub
2. Go to [Render](https://render.com/)
3. Create new Web Service
4. Connect GitHub repository
5. Set environment variables
6. Deploy

**Option 2: Railway**
1. Go to [Railway](https://railway.app/)
2. Create new project
3. Deploy from GitHub
4. Add environment variables

**Option 3: AWS EC2**
1. Launch EC2 instance
2. Install Node.js
3. Clone repository
4. Install dependencies
5. Use PM2 for process management
6. Configure Nginx as reverse proxy

### Frontend Deployment (Mobile App)

**Build APK (Android):**
```bash
cd frontend
eas build --platform android
```

**Build IPA (iOS):**
```bash
cd frontend
eas build --platform ios
```

**Publish to Stores:**
1. **Google Play Store**: Follow [Android Publishing Guide](https://developer.android.com/studio/publish)
2. **Apple App Store**: Follow [iOS Publishing Guide](https://developer.apple.com/app-store/submissions/)

---

## 🧪 Testing

### Test Backend API

**Using cURL:**
```bash
# Health check
curl http://localhost:5000/api/health

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@janasena.com","password":"Admin@123"}'

# Get posts
curl http://localhost:5000/api/posts
```

**Using Postman:**
Import the API endpoints and test each route.

---

## 🐛 Troubleshooting

### Common Issues

**1. Cannot connect to backend from mobile**
- Ensure both devices are on the same WiFi network
- Check firewall settings
- Use correct IP address (not localhost)

**2. MongoDB connection error**
- Verify MongoDB URI is correct
- Check IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

**3. AWS S3 upload fails**
- Verify AWS credentials
- Check S3 bucket permissions
- Ensure bucket policy allows public read

**4. Expo app won't load**
- Clear Expo cache: `npx expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check for port conflicts

---

## 📚 Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [Express.js Guide](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [AWS S3 Documentation](https://docs.aws.amazon.com/s3/)

---

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the documentation
3. Check GitHub issues
4. Contact the development team

---

## 📄 License

MIT License - See LICENSE file for details

---

**Built with ❤️ for JanaSena**
