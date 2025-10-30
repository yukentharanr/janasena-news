# JanaSena News - Sharing Guide

## How Sharing Works

### Two Sharing Options:

#### 1. **Share Link (WhatsApp Icon)** 
- Shares a webpage URL: `http://192.168.81.147:5000/news/{post_id}`
- WhatsApp will fetch the **Open Graph meta tags** from the URL
- Shows **rich preview** with:
  - News image/video thumbnail
  - Title
  - Description
  - Link to full article
- When user clicks the link, it opens the full news page in browser

#### 2. **Share Media (Image Icon)**
- Downloads and shares the actual media file (image/video)
- User can share the file directly to any app
- No link included, just the media file

### For Rich Previews to Work on WhatsApp:

⚠️ **IMPORTANT**: Your backend server must be **publicly accessible** on the internet.

#### Option A: Use ngrok for Testing
```bash
# In your backend folder
ngrok http 5000
```
Then update `frontend/src/constants/config.js`:
```javascript
export const BASE_URL = 'https://your-ngrok-url.ngrok.io';
```

#### Option B: Deploy to Cloud
Deploy your backend to:
- Heroku
- Railway
- Render
- AWS
- DigitalOcean
- etc.

Then update the `BASE_URL` in config.js to your production URL.

### How It Works:

1. **User taps Share button** on news card
2. **Modal appears** with 4 options:
   - **Link** (WhatsApp) - Shares URL with rich preview
   - **Media** - Shares actual media file
   - **Facebook** - Shares to Facebook
   - **More** - Opens system share sheet

3. **For Link Sharing**:
   - Message format: `📰 *Title*\n\nhttp://your-url/news/123\n\n_via JanaSena News App_`
   - WhatsApp fetches Open Graph data from URL
   - Shows preview with image, title, description
   - User clicks link → Opens full news page in browser

4. **For Media Sharing**:
   - Downloads media file to device
   - Opens system share sheet
   - User can share to any app (WhatsApp, Instagram, etc.)

### Backend Web Route

The backend serves individual news pages at `/news/:id` with:
- Full HTML page
- Open Graph meta tags for rich previews
- Responsive design
- View counter increment
- Beautiful UI with gradient background

### Testing:

1. **Local Testing** (won't show rich preview):
   - Share works but WhatsApp can't fetch preview from localhost
   - Link still works when clicked

2. **With ngrok** (shows rich preview):
   - WhatsApp can fetch Open Graph data
   - Rich preview appears in chat
   - Link opens full page in browser

3. **Production** (full functionality):
   - Deploy backend to cloud
   - Update BASE_URL in config
   - Full rich preview support
   - Professional shareable links

### Share Count Tracking

Every successful share increments the `shares` counter in the database automatically.
