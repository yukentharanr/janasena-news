# 📡 JanaSena News API Documentation

## Base URL
```
http://localhost:5000/api
```

---

## 🔐 Authentication

All admin routes require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## 📍 Endpoints

### Health Check

#### GET /health
Check if API is running.

**Response:**
```json
{
  "status": "OK",
  "message": "JanaSena News API is running",
  "timestamp": "2025-10-23T13:08:00.000Z"
}
```

---

## 🔑 Authentication Endpoints

### Login

#### POST /auth/login
Admin login to get JWT token.

**Request Body:**
```json
{
  "email": "admin@janasena.com",
  "password": "Admin@123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "admin": {
      "id": "507f1f77bcf86cd799439011",
      "name": "JanaSena Admin",
      "email": "admin@janasena.com",
      "role": "admin"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Get Profile

#### GET /auth/me
Get current admin profile (Protected).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "name": "JanaSena Admin",
    "email": "admin@janasena.com",
    "role": "admin"
  }
}
```

### Update Password

#### PUT /auth/password
Update admin password (Protected).

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "currentPassword": "Admin@123",
  "newPassword": "NewPassword@123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password updated successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## 📰 Posts Endpoints

### Get All Posts

#### GET /posts
Get all published posts with pagination.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search query

**Example:**
```
GET /posts?page=1&limit=10&search=politics
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "Latest Political Update",
      "content": "Full content here...",
      "mediaUrl": "https://s3.amazonaws.com/...",
      "mediaType": "image",
      "createdBy": {
        "_id": "507f1f77bcf86cd799439012",
        "name": "JanaSena Admin",
        "email": "admin@janasena.com"
      },
      "views": 150,
      "shares": 25,
      "tags": ["politics", "news"],
      "createdAt": "2025-10-23T10:00:00.000Z",
      "updatedAt": "2025-10-23T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

### Get Single Post

#### GET /posts/:id
Get a single post by ID.

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Latest Political Update",
    "content": "Full content here...",
    "mediaUrl": "https://s3.amazonaws.com/...",
    "mediaType": "image",
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "JanaSena Admin"
    },
    "views": 151,
    "shares": 25,
    "tags": ["politics", "news"],
    "createdAt": "2025-10-23T10:00:00.000Z"
  }
}
```

### Create Post

#### POST /posts
Create a new post (Protected, Admin only).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `title` (required): Post title (max 200 chars)
- `content` (required): Post content
- `media` (required): Image or video file
- `mediaType` (required): "image" or "video"
- `tags` (optional): Comma-separated tags

**Response:**
```json
{
  "success": true,
  "message": "Post created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "New Post",
    "content": "Content here...",
    "mediaUrl": "https://s3.amazonaws.com/...",
    "mediaType": "image",
    "createdBy": {
      "_id": "507f1f77bcf86cd799439012",
      "name": "JanaSena Admin"
    },
    "views": 0,
    "shares": 0,
    "tags": ["news"],
    "createdAt": "2025-10-23T10:00:00.000Z"
  }
}
```

### Update Post

#### PUT /posts/:id
Update an existing post (Protected, Admin only).

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `title` (optional): Updated title
- `content` (optional): Updated content
- `media` (optional): New media file
- `mediaType` (optional): "image" or "video"
- `tags` (optional): Updated tags
- `isPublished` (optional): true/false

**Response:**
```json
{
  "success": true,
  "message": "Post updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Updated Post",
    "content": "Updated content...",
    "mediaUrl": "https://s3.amazonaws.com/...",
    "mediaType": "image",
    "views": 150,
    "shares": 25
  }
}
```

### Delete Post

#### DELETE /posts/:id
Delete a post (Protected, Admin only).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "message": "Post deleted successfully"
}
```

### Increment Share Count

#### POST /posts/:id/share
Increment share count for a post.

**Response:**
```json
{
  "success": true,
  "message": "Share count updated"
}
```

### Get Admin Posts

#### GET /posts/admin/my-posts
Get all posts created by logged-in admin (Protected).

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response:**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

---

## ❌ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "field": "title",
      "message": "Title is required"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 500 Server Error
```json
{
  "success": false,
  "message": "Server error"
}
```

---

## 📝 Notes

1. All timestamps are in ISO 8601 format (UTC)
2. File uploads limited to 100MB
3. Supported image formats: JPEG, PNG, GIF
4. Supported video formats: MP4, MOV, AVI, WEBM
5. Rate limiting: 100 requests per 15 minutes per IP

---

## 🔒 Security

- All passwords are hashed using bcrypt
- JWT tokens expire after 30 days
- CORS enabled for specified origins
- Helmet.js for security headers
- Input validation on all routes
- File type validation for uploads

---

## 📊 Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error
