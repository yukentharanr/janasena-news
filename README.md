# 📱 JanaSena News App

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React Native](https://img.shields.io/badge/React%20Native-0.72-61DAFB.svg)
![Node.js](https://img.shields.io/badge/Node.js-16+-339933.svg)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

**Professional mobile news application for JanaSena with admin panel and social media sharing**

[Features](#-features) • [Setup](#-quick-setup) • [Documentation](#-documentation) • [Screenshots](#-screenshots)

</div>

---

## 🎯 Overview

JanaSena News App is a full-stack mobile application designed to deliver the latest news and updates to JanaSena supporters. The app features a beautiful, modern UI with a powerful admin panel for content management.

### Key Highlights
- ✅ **Professional UI** - Modern, clean design matching JanaSena branding
- ✅ **Admin Panel** - Complete content management system
- ✅ **Media Support** - Images and videos with AWS S3 storage
- ✅ **Social Sharing** - WhatsApp, Facebook, Twitter integration
- ✅ **Real-time Updates** - Instant news publishing
- ✅ **Secure** - JWT authentication and encrypted passwords
- ✅ **Scalable** - Cloud-based infrastructure

---

## 🚀 Quick Setup

### Prerequisites
- Node.js (v16+)
- MongoDB Atlas account
- AWS S3 account
- Expo CLI

### Installation

1. **Run Setup Script**
   ```bash
   setup.bat
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your credentials
   npm run seed
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   # Update API_URL with your IP
   npx expo start
   ```

4. **Access the App**
   - Scan QR code with Expo Go app
   - Default admin: `admin@janasena.com` / `Admin@123`

📖 **Detailed Setup**: See [SETUP_GUIDE.md](SETUP_GUIDE.md)

---

## ✨ Features

### For End Users
- 📰 **News Feed** - Scrollable feed with latest news
- 🖼️ **Media Viewer** - Full-screen image/video display
- ⬇️ **Download** - Save media to device
- 📤 **Share** - WhatsApp, Facebook, Twitter sharing
- 🔄 **Pull to Refresh** - Update news feed
- ♾️ **Infinite Scroll** - Automatic content loading

### For Administrators
- 🔐 **Secure Login** - JWT-based authentication
- ➕ **Create Posts** - Upload images/videos with content
- ✏️ **Edit Posts** - Update existing news
- 🗑️ **Delete Posts** - Remove unwanted content
- 📊 **Dashboard** - View all posts with statistics
- 🏷️ **Tags System** - Categorize news content

### Technical Features
- 🔒 **Security** - Bcrypt, JWT, Helmet.js, Rate limiting
- ⚡ **Performance** - Optimized queries, compression, CDN
- 📱 **Responsive** - Works on all screen sizes
- 🎨 **Modern UI** - Gradient headers, smooth animations
- 🌐 **RESTful API** - Well-documented endpoints
- ☁️ **Cloud Storage** - AWS S3 for media files

📋 **Full Feature List**: See [FEATURES.md](FEATURES.md)

---

## 🏗️ Tech Stack

### Frontend
- **Framework**: React Native (Expo)
- **Navigation**: React Navigation
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **UI Components**: Custom components with Ionicons
- **Media**: Expo AV, Image Picker, Sharing

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Atlas)
- **Authentication**: JWT + Bcrypt
- **Storage**: AWS S3
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

### DevOps
- **Version Control**: Git
- **Package Manager**: npm
- **Environment**: dotenv
- **Process Manager**: PM2 (production)

---

## 📁 Project Structure

```
janasena-news/
├── backend/
│   ├── config/          # Database & AWS S3 config
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth & validation
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── utils/           # Helper functions
│   └── server.js        # Entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── screens/     # App screens
│   │   ├── navigation/  # Navigation setup
│   │   ├── services/    # API services
│   │   ├── utils/       # Helper functions
│   │   └── constants/   # Colors, config
│   ├── assets/          # Images, fonts
│   └── App.js           # Entry point
│
└── docs/                # Documentation
```

---

## 📖 Documentation

- 📘 [Setup Guide](SETUP_GUIDE.md) - Complete installation instructions
- 📗 [API Documentation](API_DOCUMENTATION.md) - All API endpoints
- 📙 [Features](FEATURES.md) - Detailed feature list
- 📕 [Deployment Guide](SETUP_GUIDE.md#-deployment) - Production deployment

---

## 🖼️ Screenshots

### End User Screens
- **Home Screen**: News feed with cards
- **Detail Screen**: Full media viewer with share button (as per your sketch)
- **Splash Screen**: Branded loading screen

### Admin Screens
- **Login**: Secure admin authentication
- **Dashboard**: Post management interface
- **Create/Edit**: Media upload and content editor

---

## 🔐 Default Credentials

**Admin Login:**
```
Email: admin@janasena.com
Password: Admin@123
```

⚠️ **Important**: Change these credentials after first login!

---

## 🌱 Seeding Sample Data

To populate the database with sample news posts for testing:

```bash
cd backend

# Seed admin user only
npm run seed:admin

# Seed sample news posts (requires admin to exist first)
npm run seed:posts

# Seed everything (admin + 10 sample posts)
npm run seed:all
```

**Sample Data Includes:**
- 10 diverse news posts with images
- Topics: Youth programs, farmers rallies, healthcare, education, environment, etc.
- All posts tagged and ready to display in the end-user app

📝 **Note**: `seed:posts` will clear existing posts. See [SEEDING.md](backend/SEEDING.md) for details.

---

## 🌐 API Endpoints

### Public Routes
- `GET /api/health` - Health check
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts/:id/share` - Increment share count

### Protected Routes (Admin)
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get profile
- `POST /api/posts` - Create post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

📡 **Full API Docs**: See [API_DOCUMENTATION.md](API_DOCUMENTATION.md)

---

## 🚀 Deployment

### Backend
- **Render**: Free tier available
- **Railway**: Easy deployment
- **AWS EC2**: Full control
- **Heroku**: Simple setup

### Frontend
- **Build APK**: `eas build --platform android`
- **Build IPA**: `eas build --platform ios`
- **Publish**: Google Play Store / Apple App Store

📦 **Deployment Guide**: See [SETUP_GUIDE.md#deployment](SETUP_GUIDE.md#-deployment)

---

## 🧪 Testing

### Backend Testing
```bash
# Health check
curl http://localhost:5000/api/health

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@janasena.com","password":"Admin@123"}'
```

### Frontend Testing
- Use Expo Go app on physical device
- Use Android/iOS emulator
- Test all user flows

---

## 🐛 Troubleshooting

### Common Issues

**Cannot connect to backend:**
- Ensure both devices on same WiFi
- Use correct IP address (not localhost)
- Check firewall settings

**MongoDB connection error:**
- Verify connection string
- Check IP whitelist in Atlas
- Ensure database user has permissions

**Media upload fails:**
- Verify AWS credentials
- Check S3 bucket permissions
- Ensure bucket policy allows public read

📝 **More Solutions**: See [SETUP_GUIDE.md#troubleshooting](SETUP_GUIDE.md#-troubleshooting)

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Support

For support and queries:
- 📧 Email: support@janasena.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/janasena-news/issues)
- 📖 Docs: [Documentation](SETUP_GUIDE.md)

---

## 🙏 Acknowledgments

- JanaSena Party for the opportunity
- React Native community
- Expo team
- All contributors

---

## 📊 Project Stats

- **Total Files**: 50+
- **Lines of Code**: 5000+
- **Features**: 100+
- **API Endpoints**: 12
- **Screens**: 7
- **Components**: 15+

---

<div align="center">

**Built with ❤️ for JanaSena**

⭐ Star this repo if you find it helpful!

[Report Bug](https://github.com/yourusername/janasena-news/issues) • [Request Feature](https://github.com/yourusername/janasena-news/issues)

</div>
